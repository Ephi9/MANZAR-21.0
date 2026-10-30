import 'server-only';
import { createRemoteJWKSet, jwtVerify } from 'jose';

export interface VerifiedGoogleUser {
  email: string;
  name?: string;
  picture?: string;
  sub: string;
}

// Google public keys for Firebase Auth ID tokens
const FIREBASE_JWKS = createRemoteJWKSet(
  new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com')
);

/**
 * Cryptographically verifies a Google or Firebase ID token.
 * Validates the token against Google's public endpoints.
 * Returns the verified user profile (email, name, picture, sub) or null if invalid.
 */
export async function verifyGoogleToken(idToken: string): Promise<VerifiedGoogleUser | null> {
  if (!idToken || typeof idToken !== 'string') {
    return null;
  }

  const cleanToken = idToken.trim();

  // 1. Verify via Google's tokeninfo API (supports both Firebase ID tokens & Google OAuth ID tokens)
  try {
    const res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(cleanToken)}`, {
      method: 'GET',
    });

    if (res.ok) {
      const data = await res.json();
      if (data.email) {
        return {
          email: String(data.email).toLowerCase().trim(),
          name: data.name ? String(data.name).trim() : undefined,
          picture: data.picture ? String(data.picture).trim() : undefined,
          sub: String(data.sub || data.user_id || ''),
        };
      }
    }
  } catch (err) {
    // Network or lookup error, attempt Jose JWKS fallback
  }

  // 2. Fallback: Verify directly using Google's JWKS for Firebase Auth
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (projectId) {
    try {
      const { payload } = await jwtVerify(cleanToken, FIREBASE_JWKS, {
        issuer: `https://securetoken.google.com/${projectId}`,
        audience: projectId,
      });

      if (payload.email && typeof payload.email === 'string') {
        return {
          email: payload.email.toLowerCase().trim(),
          name: typeof payload.name === 'string' ? payload.name.trim() : undefined,
          picture: typeof payload.picture === 'string' ? payload.picture.trim() : undefined,
          sub: String(payload.sub || ''),
        };
      }
    } catch {
      // Signature or claims verification failed
    }
  }

  // 3. Isolated test token support ONLY for automated tests in development/test mode
  const isDevOrTest = process.env.NODE_ENV !== 'production';
  if (
    isDevOrTest &&
    process.env.ALLOW_DEV_OAUTH_MOCK === 'true' &&
    cleanToken.startsWith('mock_dev_token_')
  ) {
    const devEmail = cleanToken.replace('mock_dev_token_', '').toLowerCase().trim();
    if (devEmail.includes('@')) {
      return {
        email: devEmail,
        name: devEmail.split('@')[0],
        sub: `dev-sub-${devEmail}`,
      };
    }
  }

  return null;
}
