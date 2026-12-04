import { redirect } from 'next/navigation';
import { verifySession } from '@/features/auth/dal';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function GuestRegisterPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = `/cart?event=${encodeURIComponent(slug)}`;
  const session = await verifySession();

  redirect(session.isAuth ? destination : `/login?redirect=${encodeURIComponent(destination)}`);
}
