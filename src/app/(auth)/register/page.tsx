import { Metadata } from 'next';
import { PreRegistrationLoginForm } from '@/features/auth/components/PreRegistrationLoginForm';

export const metadata: Metadata = {
  title: 'Pre-Register | MANZAR 21.0',
  description: 'Pre-register for MANZAR 21.0 using your login credentials to receive delegate passes and stage access.',
};

export default function RegisterPage() {
  return <PreRegistrationLoginForm />;
}
