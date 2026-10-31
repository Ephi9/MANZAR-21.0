import { Metadata } from 'next';
import { Suspense } from 'react';
import { PreRegistrationLoginForm } from '@/features/auth/components/PreRegistrationLoginForm';

export const metadata: Metadata = {
  title: 'Sign In | MANZAR 21.0',
  description: 'Sign in to your MANZAR 21.0 festival delegate or admin account.',
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen w-full flex items-center justify-center bg-background text-zinc-500 font-mono text-sm">Loading portal...</div>}>
      <PreRegistrationLoginForm initialMode="signin" />
    </Suspense>
  );
}
