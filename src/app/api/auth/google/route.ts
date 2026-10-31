import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { createSession } from '@/lib/session';
import { ensureFestivalRegistration } from '@/features/registration/service';
import { verifyGoogleToken } from '@/lib/google-auth';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';

/**
 * POST /api/auth/google
 * Called by client-side Firebase Auth Web SDK or Google One-Tap.
 * Authenticates the user with a cryptographically verified Google/Firebase ID token,
 * provisions or updates their delegate profile in PostgreSQL,
 * guarantees generation of their MANZAR 21.0 entry registration pass,
 * and issues a secure HTTP-only Jose session.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const idToken = body.idToken;

    if (!idToken || typeof idToken !== 'string') {
      return NextResponse.json(
        { error: 'Google ID token is required for authentication' },
        { status: 401 }
      );
    }

    // 1. Cryptographically verify the ID token
    const verified = await verifyGoogleToken(idToken);
    if (!verified || !verified.email) {
      return NextResponse.json(
        { error: 'Invalid or expired Google authentication credentials' },
        { status: 401 }
      );
    }

    const email = verified.email;
    const name = verified.name || body.name || email.split('@')[0];
    const attendeeType = body.attendeeType === 'alumni' ? 'alumni' : 'other_college';
    const collegeLabel =
      body.college ||
      (attendeeType === 'alumni' ? 'ICT Mumbai Alumni' : 'Visiting College Student');

    // 2. Find or create user
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: { equals: email, mode: 'insensitive' } },
          { username: { equals: email, mode: 'insensitive' } },
        ],
      },
    });

    // Guard against unauthorized privilege escalation
    if (user && user.role === 'ADMIN' && idToken.startsWith('mock_dev_token_')) {
      return NextResponse.json(
        { error: 'Admin accounts cannot be accessed via unverified dev tokens' },
        { status: 403 }
      );
    }

    if (!user) {
      const dummyPasswordHash = `oauth_google_${crypto.randomBytes(16).toString('hex')}`;
      user = await prisma.user.create({
        data: {
          email,
          name,
          role: 'STUDENT',
          passwordHash: dummyPasswordHash,
          college: collegeLabel,
        },
      });
    } else {
      // Update name/college if improved details provided
      user = await prisma.user.update({
        where: { id: user.id },
        data: {
          name: name || user.name,
          college: user.college || collegeLabel,
        },
      });
    }

    // 3. Guarantee Festival Registration and Ticket Pass exist
    await ensureFestivalRegistration(user.id, attendeeType).catch((err) => {
      console.warn('Could not auto-create registration for Google user:', err);
    });

    // 4. Issue HTTP-only Jose session
    await createSession(user.id, user.role as any);

    const redirectPath = user.role === 'ADMIN' ? '/admin' : '/dashboard';
    return NextResponse.json({
      success: true,
      redirectPath,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error: any) {
    console.error('Error in POST /api/auth/google:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to complete Google authentication' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/auth/google
 * Standard Google OAuth initiation endpoint.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || `${appUrl}/api/auth/google/callback`;

  // If Google OAuth Client ID is configured, redirect to Google OAuth consent
  if (clientId) {
    const rootUrl = 'https://accounts.google.com/o/oauth2/v2/auth';
    const state = searchParams.get('state') || searchParams.get('redirect') || searchParams.get('attendeeType') || '';
    const options: Record<string, string> = {
      redirect_uri: redirectUri,
      client_id: clientId,
      access_type: 'offline',
      response_type: 'code',
      prompt: 'consent',
      scope: [
        'https://www.googleapis.com/auth/userinfo.profile',
        'https://www.googleapis.com/auth/userinfo.email',
      ].join(' '),
    };
    if (state) options.state = state;

    const qs = new URLSearchParams(options);
    return NextResponse.redirect(`${rootUrl}?${qs.toString()}`);
  }

  // If server-side OAuth is not configured, redirect back to login or register with notice
  const referer = request.headers.get('referer') || '';
  const isRegister = referer.includes('/register') || searchParams.get('attendeeType') || searchParams.get('state') === 'register';
  const returnPath = isRegister ? '/register' : '/login';
  const returnUrl = new URL(returnPath, request.url);
  returnUrl.searchParams.set('google_not_configured', '1');
  return NextResponse.redirect(returnUrl);
}
