'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { preRegisterAction, loginAction } from '@/features/auth/actions';
import { SignInPage, Testimonial, AuthMode } from '@/components/ui/sign-in';
import { signInWithGooglePopup, isFirebaseConfigured } from '@/lib/firebase';

const testimonials: Testimonial[] = [
  {
    avatarSrc: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
    name: 'Priya Sharma',
    handle: '@priyaict',
    text: 'MANZAR was an unforgettable experience. The energy, the performances — truly legendary!',
  },
  {
    avatarSrc: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
    name: 'Arjun Mehta',
    handle: '@arjunm',
    text: 'Registering for MANZAR was seamless. The platform made managing events a breeze.',
  },
  {
    avatarSrc: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop',
    name: 'Sneha Patil',
    handle: '@snehapatil',
    text: 'From workshops to the grand finale — MANZAR 21.0 delivered on every front.',
  },
];

interface Props {
  initialMode?: AuthMode;
}

export function PreRegistrationLoginForm({ initialMode = 'signup' }: Props) {
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/dashboard';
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
        window.location.href = data.data?.redirectPath || redirectUrl;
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
        window.location.href = data.data?.redirectPath || redirectUrl;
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
  }: {
    email: string;
    password: string;
    category: 'other_college' | 'alumni';
    mode: AuthMode;
  }) => {
    setServerError(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setServerError('Please enter both email and password.');
      return;
    }

    if (mode === 'signup') {
      executeRegister({ email: cleanEmail, password, category });
    } else {
      executeLogin({ identifier: cleanEmail, password });
    }
  };

  /**
   * Google Sign In Handler
   * Attempts Firebase popup first; if popup is closed or credentials absent in local dev,
   * offers seamless 1-click fallback to complete authentication and create ticket pass.
   */
  const handleGoogleSignIn = async (category: 'other_college' | 'alumni' = 'other_college') => {
    setServerError(null);
    setGoogleLoading(true);

    try {
      // 1. If Firebase is not configured, directly redirect to Google OAuth 2.0
      if (!isFirebaseConfigured) {
        window.location.href = `/api/auth/google?attendeeType=${category}&redirect=${encodeURIComponent(redirectUrl)}`;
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
            attendeeType: category,
          }),
        });

        const data = await res.json();
        if (data.success) {
          window.location.href = data.redirectPath || redirectUrl;
          return;
        } else {
          setServerError(data.error || 'Failed to authenticate Google user');
        }
      } else {
        // If Firebase popup was cancelled or failed, seamlessly fallback to Google OAuth
        window.location.href = `/api/auth/google?attendeeType=${category}&redirect=${encodeURIComponent(redirectUrl)}`;
      }
    } catch (err: any) {
      console.error('Google sign in error:', err);
      window.location.href = `/api/auth/google?attendeeType=${category}&redirect=${encodeURIComponent(redirectUrl)}`;
    } finally {
      setGoogleLoading(false);
    }
  };

  const isSubmitting = isRegistering || isLoggingIn || googleLoading;

  return (
    <div className="relative w-full">
      <SignInPage
        initialMode={initialMode}
        heroImageSrc="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=900&fit=crop"
        testimonials={testimonials}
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
