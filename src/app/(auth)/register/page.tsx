import { Metadata } from 'next';
import { Suspense } from 'react';
import { PreRegistrationLoginForm } from '@/features/auth/components/PreRegistrationLoginForm';

export const metadata: Metadata = {
  title: 'Competition Pre-Register | MANZAR 21.0',
  description: 'Pre-register for MANZAR 21.0 competitions (8–12 Jan 2027) to receive early notification and priority access when competitive event registrations open. Concert passes released separately.',
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen w-full flex items-center justify-center bg-background text-zinc-500 font-mono text-sm">Loading registration...</div>}>
      <PreRegistrationLoginForm initialMode="signup" />
    </Suspense>
  );
}
