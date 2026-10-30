'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAction } from 'next-safe-action/hooks';
import { loginAction } from '@/features/auth/actions';
import { SignInPage } from '@/components/ui/sign-in';
import type { Testimonial } from '@/components/ui/sign-in';

const loginSchema = z.object({
  identifier: z.string().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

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

  const { setValue, handleSubmit } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const { execute, isExecuting } = useAction(loginAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        window.location.href = data.data?.redirectPath || redirectUrl;
      } else {
        setServerError('Login failed. Please check your credentials.');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Invalid email or password');
    },
  });

  const handleSignIn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);
    const formData = new FormData(event.currentTarget);
    const identifier = formData.get('email') as string;
    const password = formData.get('password') as string;
    execute({ identifier, password });
  };

  return (
    <div className="relative">
      {serverError && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm backdrop-blur-md shadow-lg">
          {serverError}
        </div>
      )}
      <SignInPage
        title={
          <>
            Welcome to{' '}
            <span className="text-[var(--manzar-primary)] font-bold">MANZAR</span>
          </>
        }
        description="Sign in to access your festival dashboard and manage your registrations"
        heroImageSrc="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=900&fit=crop"
        testimonials={testimonials}
        onSignIn={handleSignIn}
        onGoogleSignIn={() => {
          // Google sign-in not supported — show a toast/alert
          alert('Google sign-in is not available. Please use your email and password.');
        }}
        onResetPassword={() => router.push('/register')}
        onCreateAccount={() => router.push('/register')}
      />
    </div>
  );
}

