import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { createSession } from '@/lib/session';
import { ensureFestivalRegistration } from '@/features/registration/service';
import crypto from 'crypto';

function safeRedirectPath(path: any, fallback = '/dashboard'): string {
  if (typeof path === 'string') {
    const clean = path.trim();
    if (clean.startsWith('/') && !clean.startsWith('//') && !clean.startsWith('/\\') && !clean.includes(':')) {
      return clean;
    }
  }
  return fallback;
}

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

    // 3. Decode state to retrieve mandated attendeeType and instituteName
    let attendeeType = 'other_college';
    let instituteName: string | null = null;
    let redirectUrl = '/dashboard';

    if (state) {
      try {
        const decoded = JSON.parse(Buffer.from(state, 'base64url').toString('utf-8'));
        if (decoded.attendeeType) attendeeType = decoded.attendeeType;
        if (decoded.instituteName) instituteName = decoded.instituteName;
        if (decoded.redirect) redirectUrl = safeRedirectPath(decoded.redirect, '/dashboard');
      } catch {
        if (state === 'alumni') {
          attendeeType = 'alumni';
        } else if (state.startsWith('/') && !state.startsWith('//') && !state.startsWith('/\\') && !state.includes(':')) {
          redirectUrl = state;
        }
      }
    }

    const isAlumni = attendeeType === 'alumni';
    const college = isAlumni
      ? 'ICT Mumbai Alumni'
      : (instituteName || 'Visiting College Student');

    // 4. Find or create user
    let user = await prisma.user.findFirst({
      where: { email: { equals: email, mode: 'insensitive' } },
    });

    if (!user) {
      const dummyPasswordHash = `oauth_google_${crypto.randomBytes(16).toString('hex')}`;
      user = await prisma.user.create({
        data: {
          email,
          name,
          role: 'STUDENT',
          passwordHash: dummyPasswordHash,
          college,
          instituteName: isAlumni ? null : instituteName,
          attendeeType,
        },
      });
    } else {
      user = await prisma.user.update({
        where: { id: user.id },
        data: {
          name: name || user.name,
          college: user.role === 'ADMIN' ? user.college : (instituteName || user.college || college),
          instituteName: (!isAlumni && instituteName) ? instituteName : user.instituteName,
          attendeeType: user.role === 'ADMIN' ? user.attendeeType : (attendeeType || user.attendeeType),
        },
      });
    }

    // 5. Ensure festival registration and ticket pass
    await ensureFestivalRegistration(user.id, attendeeType).catch(console.error);

    // 6. Create session and redirect
    await createSession(user.id, user.role as any);
    let destination = user.role === 'ADMIN' ? '/admin' : safeRedirectPath(redirectUrl, '/dashboard');
    if (user.role === 'ADMIN') destination = '/admin';
    return NextResponse.redirect(new URL(destination, request.url));
  } catch (error) {
    console.error('Google OAuth callback error:', error);
    return NextResponse.redirect(new URL('/login?error=google_error', request.url));
  }
}

