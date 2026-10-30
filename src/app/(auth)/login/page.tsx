import { Metadata } from 'next';
import { PreRegistrationLoginForm } from '@/features/auth/components/PreRegistrationLoginForm';

export const metadata: Metadata = {
  title: 'Sign In | MANZAR 21.0',
  description: 'Sign in to your MANZAR 21.0 festival delegate or admin account.',
};

export default function LoginPage() {
  return <PreRegistrationLoginForm initialMode="signin" />;
}
