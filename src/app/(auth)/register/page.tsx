import { Metadata } from 'next';
import { Suspense } from 'react';
import { PreRegistrationLoginForm } from '@/features/auth/components/PreRegistrationLoginForm';

export const metadata: Metadata = {
  title: 'Official Event Registration | MANZAR 21.0',
  description: 'Register for MANZAR 21.0 competitions (8–12 Jan 2027) to secure your participation slots, team registrations, and official entry passes.',
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<div role="status" className="min-h-screen bg-black text-white px-8 py-32"><h1 className="text-3xl">Create your MANZAR account</h1><p className="mt-4 text-zinc-400">Preparing secure signup…</p></div>}>
      <PreRegistrationLoginForm initialMode="signup" />
    </Suspense>
  );
}
