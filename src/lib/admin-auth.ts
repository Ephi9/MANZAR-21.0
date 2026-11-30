import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { decrypt, SessionPayload } from '@/lib/session';
import { SESSION_COOKIE_NAME } from '@/lib/constants';

async function extractSessionFromRequest(req?: NextRequest | Request): Promise<SessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (sessionCookie) {
      const payload = await decrypt(sessionCookie);
      if (payload?.userId) return payload;
    }

    if (req) {
      const authHeader = req.headers.get('authorization') || req.headers.get('Authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.substring(7).trim();
        if (token) {
          const payload = await decrypt(token);
          if (payload?.userId) return payload;
        }
      }
    }
  } catch (error) {
    console.error('Failed to extract session:', error);
  }
  return null;
}

/**
 * Verifies that the current request has a valid ADMIN session.
 */
export async function verifyAdminSession(req?: NextRequest | Request): Promise<SessionPayload | null> {
  const payload = await extractSessionFromRequest(req);
  if (payload && payload.role === 'ADMIN') {
    return payload;
  }
  return null;
}

/**
 * Verifies that the current request has a valid ADMIN or COORDINATOR session.
 */
export async function verifyStaffSession(req?: NextRequest | Request): Promise<SessionPayload | null> {
  const payload = await extractSessionFromRequest(req);
  if (payload && (payload.role === 'ADMIN' || payload.role === 'COORDINATOR')) {
    return payload;
  }
  return null;
}
