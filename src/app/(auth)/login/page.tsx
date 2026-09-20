import { Metadata } from 'next';
import { LoginForm } from '@/features/auth/components/LoginForm';

export const metadata: Metadata = {
  title: 'Admin Portal Login | MANZAR 21.0',
  description: 'Restricted access for MANZAR 21.0 festival administrators.',
};

export default function LoginPage() {
  return <LoginForm />;
}
