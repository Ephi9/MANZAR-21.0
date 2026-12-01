import { redirect } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function GuestRegisterPage({ params }: PageProps) {
  const { slug } = await params;

  redirect(`/cart?event=${encodeURIComponent(slug)}`);
}
