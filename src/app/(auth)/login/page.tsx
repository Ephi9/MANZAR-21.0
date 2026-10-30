import { Metadata } from 'next';
import { PreRegistrationLoginForm } from '@/features/auth/components/PreRegistrationLoginForm';

export const metadata: Metadata = {
  title: 'Sign In | MANZAR 21.0',
  description: 'Sign in to your MANZAR account to access your festival dashboard and manage event registrations.',
};

export default function LoginPage() {
  return <PreRegistrationLoginForm />;
}
