import { Metadata } from 'next';
import { RegisterForm } from '@/features/auth/components/RegisterForm';

export const metadata: Metadata = {
  title: 'Register | MANZAR 21.0',
  description: 'Register for MANZAR event platform.',
};

export default function RegisterPage() {
  return <RegisterForm />;
}
