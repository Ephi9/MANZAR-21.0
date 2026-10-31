import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { createSession } from '@/lib/session';
import { ensureFestivalRegistration } from '@/features/registration/service';
import crypto from 'crypto';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state') || '';
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://manzar21.me';
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || `${appUrl}/api/auth/google/callback`;
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!code || !clientId || !clientSecret) {
    return NextResponse.redirect(new URL('/login?error=google_auth_failed', request.url));
  }

  try {
    // 1. Exchange authorization code for access token
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      console.error('Failed to get Google token:', tokenData);
      return NextResponse.redirect(new URL('/login?error=google_token_failed', request.url));
    }

    // 2. Fetch user profile from Google
    const profileRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = await profileRes.json();

    if (!profile.email) {
      return NextResponse.redirect(new URL('/login?error=no_email_from_google', request.url));
    }

    const email = profile.email.toLowerCase().trim();
    const name = profile.name || email.split('@')[0];

    // 3. Find or create user
    let user = await prisma.user.findFirst({
      where: { email: { equals: email, mode: 'insensitive' } },
    });

    const isAlumni = state === 'alumni';
    const college = isAlumni ? 'ICT Mumbai Alumni' : 'Visiting College Student';

    if (!user) {
      const dummyPasswordHash = `oauth_google_${crypto.randomBytes(16).toString('hex')}`;
      user = await prisma.user.create({
        data: {
          email,
          name,
          role: 'STUDENT',
          passwordHash: dummyPasswordHash,
          college,
        },
      });
    }

    // 4. Ensure festival registration and ticket pass
    await ensureFestivalRegistration(user.id, state).catch(console.error);

    // 5. Create session and redirect
    await createSession(user.id, user.role as any);
    let destination = user.role === 'ADMIN' ? '/admin' : '/dashboard';
    if (user.role !== 'ADMIN' && state.startsWith('/') && !state.startsWith('//')) {
      destination = state;
    }
    return NextResponse.redirect(new URL(destination, request.url));
  } catch (error) {
    console.error('Google OAuth callback error:', error);
    return NextResponse.redirect(new URL('/login?error=google_error', request.url));
  }
}

