'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { registerAction } from '@/features/auth/actions';
import { SignUpPage, Testimonial } from '@/components/ui/sign-up';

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

export function PreRegistrationRegisterForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const { execute, isExecuting } = useAction(registerAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        window.location.href = '/dashboard';
      } else {
        setServerError('Registration could not be completed. Please try again.');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Failed to complete registration. Please check your details.');
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const formData = new FormData(e.currentTarget);
    const name = (formData.get('name') as string)?.trim();
    const email = (formData.get('email') as string)?.trim().toLowerCase();
    const phone = (formData.get('phone') as string)?.trim();
    const college = (formData.get('college') as string)?.trim() || 'Institute of Chemical Technology, Mumbai';
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    if (password !== confirmPassword) {
      setServerError('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setServerError('Password must be at least 8 characters');
      return;
    }

    execute({
      name,
      email,
      phone,
      college,
      password,
    });
  };

  return (
    <SignUpPage
      title={
        <>
          Pre-Register for{' '}
          <span className="text-[var(--manzar-primary,#ea580c)] font-extrabold">MANZAR 21.0</span>
        </>
      }
      description="Create your festival delegate account to reserve passes, join competitions, and receive priority announcements."
      heroImageSrc="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=900&fit=crop"
      testimonials={testimonials}
      onSubmit={handleSubmit}
      isLoading={isExecuting}
      errorMessage={serverError}
      onSignInClick={() => router.push('/login')}
    />
  );
}

export default PreRegistrationRegisterForm;

