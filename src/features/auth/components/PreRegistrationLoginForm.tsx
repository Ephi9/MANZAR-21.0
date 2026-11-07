'use client';

import React, { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { preRegisterAction, loginAction } from '@/features/auth/actions';
import { AuthUI } from '@/components/ui/auth-ui';
type AuthMode = 'signin' | 'signup';
import { signInWithGooglePopup, isFirebaseConfigured } from '@/lib/firebase';


function getSafeRedirectUrl(url: string | null | undefined, fallback = '/dashboard'): string {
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

interface Props {
  initialMode?: AuthMode;
}

export function PreRegistrationLoginForm({ initialMode = 'signup' }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = getSafeRedirectUrl(searchParams.get('redirect'), '/dashboard');
  const urlError = searchParams.get('error');
  const googleNotConfigured = searchParams.get('google_not_configured');

  const getInitialError = () => {
    if (googleNotConfigured) {
      return 'Google OAuth is not configured on this environment. Please sign up or sign in using email and password.';
    }
    if (!urlError) return null;
    const decoded = decodeURIComponent(urlError);
    switch (decoded) {
      case 'google_auth_failed':
        return 'Google authentication could not be completed. Please try again or use email and password.';
      case 'google_token_failed':
        return 'Could not exchange credentials with Google. Please try again.';
      case 'no_email_from_google':
        return 'Your Google account did not return a verified email address.';
      case 'google_error':
        return 'An error occurred during Google sign in. Please try again.';
      default:
        return decoded;
    }
  };

  const [serverError, setServerError] = useState<string | null>(getInitialError());
  const [googleLoading, setGoogleLoading] = useState(false);

  // Pre-Register Action (for Sign Up)
  const { execute: executeRegister, isExecuting: isRegistering } = useAction(preRegisterAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        window.location.href = getSafeRedirectUrl(data.data?.redirectPath, redirectUrl);
      } else {
        setServerError('Registration failed. Please check your details.');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Registration failed. Please check your details.');
    },
  });

  // Login Action (for Sign In)
  const { execute: executeLogin, isExecuting: isLoggingIn } = useAction(loginAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        window.location.href = getSafeRedirectUrl(data.data?.redirectPath, redirectUrl);
      } else {
        setServerError('Login failed. Please check your credentials.');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Invalid email or password.');
    },
  });

  const handleSubmit = ({
    email,
    password,
    category,
    mode,
    instituteName,
  }: {
    email: string;
    password: string;
    category: 'other_college' | 'alumni';
    mode: AuthMode;
    instituteName?: string;
  }) => {
    setServerError(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setServerError('Please enter both email and password.');
      return;
    }

    if (mode === 'signup') {
      const cleanInstitute = instituteName?.trim();
      if (category === 'other_college' && !cleanInstitute) {
        setServerError('Please enter your Institute Name.');
        return;
      }
      executeRegister({ email: cleanEmail, password, category, instituteName: cleanInstitute });
    } else {
      executeLogin({ identifier: cleanEmail, password });
    }
  };

  /**
   * Google Sign In Handler
   * Attempts Firebase popup first; if popup is closed or credentials absent in local dev,
   * offers seamless 1-click fallback to complete authentication and create ticket pass.
   * Mandates attendee type and institute name.
   */
  const handleGoogleSignIn = async ({
    category,
    instituteName = '',
    mode = 'signup',
  }: {
    category?: 'other_college' | 'alumni';
    instituteName?: string;
    mode?: 'signin' | 'signup';
  }) => {
    setServerError(null);

    const cleanInstitute = instituteName?.trim() || '';
    if (mode === 'signup' && category === 'other_college' && !cleanInstitute) {
      setServerError('Please enter your Institute Name before continuing with Google.');
      return;
    }

    setGoogleLoading(true);

    const googleParams = new URLSearchParams({
      redirect: redirectUrl,
      mode,
      ...(mode === 'signup' && category ? { attendeeType: category } : {}),
      ...(mode === 'signup' && cleanInstitute ? { instituteName: cleanInstitute } : {}),
    });

    const redirectToGoogleOAuth = () => {
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const safeTarget = new URL(`/api/auth/google?${googleParams.toString()}`, origin);
      if (safeTarget.origin === origin) {
        window.location.assign(safeTarget.pathname + safeTarget.search);
      }
    };

    try {
      // 1. If Firebase is not configured, directly redirect to Google OAuth 2.0
      if (!isFirebaseConfigured) {
        redirectToGoogleOAuth();
        return;
      }

      // 2. Try Firebase Google Popup if configured
      const fbResult = await signInWithGooglePopup();

      if (fbResult.success && fbResult.idToken) {
        // Authenticate via server session API with cryptographically verified token
        const res = await fetch('/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            idToken: fbResult.idToken,
            mode,
            attendeeType: mode === 'signup' ? category : undefined,
            instituteName: mode === 'signup' ? cleanInstitute : undefined,
          }),
        });

        const data = await res.json();
        if (data.success) {
          const dest = getSafeRedirectUrl(data.redirectPath, redirectUrl);
          router.push(dest);
          router.refresh();
          return;
        } else {
          setServerError(data.error || 'Failed to authenticate Google user');
        }
      } else {
        // If Firebase popup was cancelled or failed, seamlessly fallback to Google OAuth
        redirectToGoogleOAuth();
      }
    } catch (err: unknown) {
      console.error('Google sign in error:', err);
      redirectToGoogleOAuth();
    } finally {
      setGoogleLoading(false);
    }
  };

  const isSubmitting = isRegistering || isLoggingIn || googleLoading;

  return (
    <div className="relative w-full">
      <AuthUI
        initialMode={initialMode}
                isLoading={isSubmitting}
        errorMessage={serverError}
        onGoogleSignIn={handleGoogleSignIn}
        onSubmit={handleSubmit}
        onResetPassword={() => {
          alert('To reset your festival account password, please contact the secretariat or sign up again.');
        }}
      />
    </div>
  );
}

export default PreRegistrationLoginForm;
