import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { decrypt, SessionPayload } from '@/lib/session';
import { SESSION_COOKIE_NAME } from '@/lib/constants';

/**
 * Verifies that the current request has a valid ADMIN session.
 * Checks HTTP-only session cookie first, then Authorization Bearer header.
 */
export async function verifyAdminSession(req?: NextRequest | Request): Promise<SessionPayload | null> {
  try {
    // 1. Check HTTP-only cookie
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (sessionCookie) {
      const payload = await decrypt(sessionCookie);
      if (payload && payload.role === 'ADMIN') {
        return payload;
      }
    }

    // 2. Fallback to Authorization header if present
    if (req) {
      const authHeader = req.headers.get('authorization') || req.headers.get('Authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.substring(7).trim();
        if (token) {
          const payload = await decrypt(token);
          if (payload && payload.role === 'ADMIN') {
            return payload;
          }
        }
      }
    }
  } catch (error) {
    console.error('Failed to verify admin session:', error);
  }

  return null;
}
