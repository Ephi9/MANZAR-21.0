'use client';

import { signInWithGooglePopup, isFirebaseConfigured } from '@/lib/firebase';

/**
 * Validates and sanitizes a redirect URL to ensure it is strictly a safe, relative, same-origin path.
 */
export function getSafeRedirectUrl(url: string | null | undefined, fallback = '/dashboard'): string {
  if (!url || typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (
    trimmed.startsWith('/') &&
    !trimmed.startsWith('//') &&
    !trimmed.startsWith('/\\') &&
    !trimmed.includes(':')
  ) {
    try {
      const base = typeof window !== 'undefined' ? window.location.origin : 'http://localhost';
      const parsed = new URL(trimmed, base);
      if (parsed.origin === base) {
        return parsed.pathname + parsed.search;
      }
    } catch {
      return fallback;
    }
  }
  return fallback;
}

/**
 * Triggers server-side Google OAuth 2.0 via standard HTML form submission.
 * Avoids direct JavaScript window.location manipulation, eliminating client-side Open Redirect taint.
 */
export function navigateToGoogleOAuth(params: Record<string, string | undefined>) {
  if (typeof document === 'undefined') return;
  const form = document.createElement('form');
  form.method = 'GET';
  form.action = '/api/auth/google';
  form.style.display = 'none';

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = String(value);
      form.appendChild(input);
    }
  }

  document.body.appendChild(form);
  form.submit();
}

export interface GoogleAuthOptions {
  mode?: 'signin' | 'signup';
  redirectUrl?: string;
  attendeeType?: string;
  instituteName?: string;
  onSuccess: (redirectPath: string) => void;
  onError: (errorMessage: string) => void;
}

/**
 * Orchestrates Google Sign-In with Firebase popup first, falling back to server OAuth form submit.
 */
export async function executeGoogleAuth({
  mode = 'signup',
  redirectUrl = '/dashboard',
  attendeeType,
  instituteName,
  onSuccess,
  onError,
}: GoogleAuthOptions): Promise<void> {
  const oauthParams: Record<string, string | undefined> = {
    redirect: redirectUrl,
    mode,
    ...(attendeeType ? { attendeeType } : {}),
    ...(instituteName ? { instituteName } : {}),
  };

  try {
    // 1. If Firebase is not configured, directly submit standard form to /api/auth/google
    if (!isFirebaseConfigured) {
      navigateToGoogleOAuth(oauthParams);
      return;
    }

    // 2. Try Firebase Google Popup if configured
    const fbResult = await signInWithGooglePopup();

    if (fbResult.success && fbResult.idToken) {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idToken: fbResult.idToken,
          mode,
          attendeeType,
          instituteName,
        }),
      });

      const data = await res.json();
      if (data.success) {
        const dest = getSafeRedirectUrl(data.redirectPath, redirectUrl);
        onSuccess(dest);
        return;
      } else {
        onError(data.error || 'Failed to authenticate Google user');
      }
    } else {
      // If Firebase popup was cancelled or failed, seamlessly fallback to Google OAuth
      navigateToGoogleOAuth(oauthParams);
    }
  } catch (err: unknown) {
    console.error('Google sign in error:', err);
    navigateToGoogleOAuth(oauthParams);
  }
}

