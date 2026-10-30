import { Metadata } from 'next';
import { PreRegistrationLoginForm } from '@/features/auth/components/PreRegistrationLoginForm';

export const metadata: Metadata = {
  title: 'Pre-Register | MANZAR 21.0',
  description: 'Pre-register for MANZAR 21.0 to get official delegate passes, reserve seats for pronites, and enter competitions.',
};

export default function RegisterPage() {
  return <PreRegistrationLoginForm initialMode="signup" />;
}
