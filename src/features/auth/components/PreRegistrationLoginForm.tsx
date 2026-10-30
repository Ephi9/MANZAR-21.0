'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { preRegisterAction, loginAction } from '@/features/auth/actions';
import { SignInPage, Testimonial, AuthMode } from '@/components/ui/sign-in';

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
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/dashboard';
  const urlError = searchParams.get('error');

  const [serverError, setServerError] = useState<string | null>(null);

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

  const isSubmitting = isRegistering || isLoggingIn;

  // Determine Google setup explanation
  let googleNote = null;
  if (urlError === 'google_not_configured') {
    googleNote =
      'Google Authentication requires GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to be added to your environment variables. In the meantime, please use Email and Password above to sign up or sign in!';
  } else if (urlError === 'google_auth_failed' || urlError === 'google_error') {
    googleNote = 'Google authentication could not be completed. Please use Email and Password.';
  }

  return (
    <div className="relative w-full">
      <SignInPage
        initialMode={initialMode}
        heroImageSrc="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=900&fit=crop"
        testimonials={testimonials}
        isLoading={isSubmitting}
        errorMessage={serverError}
        googleErrorMessage={googleNote}
        onSubmit={handleSubmit}
        onResetPassword={() => {
          alert('To reset your festival account password, please contact the secretariat or sign up again.');
        }}
      />
    </div>
  );
}

export default PreRegistrationLoginForm;
