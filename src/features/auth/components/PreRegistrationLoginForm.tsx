'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { preRegisterAction } from '@/features/auth/actions';
import { SignInPage, Testimonial } from '@/components/ui/sign-in';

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

export function PreRegistrationLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/dashboard';

  const [serverError, setServerError] = useState<string | null>(null);

  const { execute, isExecuting } = useAction(preRegisterAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        window.location.href = data.data?.redirectPath || redirectUrl;
      } else {
        setServerError('Authentication failed. Please check your details.');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Invalid credentials. Please try again.');
    },
  });

  const handleSignIn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);
    const formData = new FormData(event.currentTarget);
    const email = (formData.get('email') as string)?.trim().toLowerCase();
    const password = formData.get('password') as string;
    const category = (formData.get('category') as 'alumni' | 'other_college') || 'other_college';

    if (!email || !password) {
      setServerError('Please enter both email and password.');
      return;
    }

    execute({ email, password, category });
  };

  return (
    <div className="relative w-full">
      {serverError && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-200 text-xs backdrop-blur-md shadow-xl flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
          <span>{serverError}</span>
        </div>
      )}
      <SignInPage
        title={
          <>
            Welcome to{' '}
            <span className="text-[var(--manzar-primary,#ea580c)] font-extrabold">MANZAR 21.0</span>
          </>
        }
        description="Pre-register or sign in with your email and password to access your festival passes"
        heroImageSrc="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=900&fit=crop"
        testimonials={testimonials}
        showCategory={true}
        defaultCategory="other_college"
        submitButtonText="Pre-Register / Sign In"
        isLoading={isExecuting}
        onSignIn={handleSignIn}
        onGoogleSignIn={() => {
          alert('Google authentication is temporarily unavailable. Please use email and password.');
        }}
      />
    </div>
  );
}

export default PreRegistrationLoginForm;
