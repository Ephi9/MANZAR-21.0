import { Metadata } from 'next';
import { LoginForm } from '@/features/auth/components/LoginForm';

export const metadata: Metadata = {
  title: 'Login | MANZAR 21.0',
  description: 'Login to MANZAR event platform.',
};

export default function LoginPage() {
  return <LoginForm />;
}
