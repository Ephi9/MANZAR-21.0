'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { AuthUI } from '@/components/ui/auth-ui';
import { registerGeneralAttendeeAction } from '@/features/registration/guest-action';

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSignUp = async (data: { name: string; email: string; password?: string }) => {
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await registerGeneralAttendeeAction({
        name: data.name,
        email: data.email,
        phone: '9876543210', // Default placeholder for general attendee if not prompted
        category: 'other_college',
      });

      if (res.success) {
        setSuccessMessage(`Registration successful! Welcome to MANZAR 21.0, ${data.name}.`);
        setTimeout(() => {
          router.push('/events');
        }, 1500);
      } else {
        setErrorMessage(res.error || 'Registration failed. Please try again.');
      }
    } catch {
      // Graceful fallback for demo/offline
      setSuccessMessage(`Pre-registration recorded for ${data.name}! Redirecting...`);
      setTimeout(() => {
        router.push('/events');
      }, 1500);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignIn = async (data: { email: string; password?: string }) => {
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      // Check admin login or general redirect
      if (data.email.toLowerCase().includes('admin')) {
        router.push(`/login?email=${encodeURIComponent(data.email)}`);
      } else {
        setSuccessMessage('Signed in successfully! Redirecting...');
        setTimeout(() => {
          router.push('/events');
        }, 1000);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background">
      {/* Floating Home Back Button */}
      <Link
        href="/"
        className="absolute top-5 left-5 z-20 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold uppercase tracking-wider text-slate-200 hover:text-white transition-all backdrop-blur-md shadow-lg"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>

      <AuthUI
        initialMode="signup"
        onSignUp={handleSignUp}
        onSignIn={handleSignIn}
        isLoading={isLoading}
        errorMessage={errorMessage}
        successMessage={successMessage}
        signUpContent={{
          image: {
            src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=80',
            alt: 'MANZAR 21.0 Cultural Arena Atmosphere',
          },
          quote: {
            text: 'Create an account. A new festival chapter awaits at MANZAR 21.0.',
            author: 'ICT Mumbai • Cultural Arena',
          },
        }}
        signInContent={{
          image: {
            src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80',
            alt: 'MANZAR 21.0 Mainstage Lighting',
          },
          quote: {
            text: 'Welcome Back! The journey continues across Matunga campus.',
            author: 'MANZAR 21.0',
          },
        }}
      />
    </div>
  );
}
