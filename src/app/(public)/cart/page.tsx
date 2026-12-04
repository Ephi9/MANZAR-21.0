import { Metadata } from 'next';
import { RegistrationCartExperience } from '@/components/registration/RegistrationCartExperience';

export const metadata: Metadata = {
  title: 'Event Registration & Pro Nite Pass | MANZAR 21.0',
  description:
    'Register for individual and group MANZAR 21.0 competitions, unlock tiered Pro Nite discounts, verify institutional eligibility, and receive individual entry QR passes.',
};

export default async function CartPage({ searchParams }: { searchParams: Promise<{ event?: string }> }) {
  const { event } = await searchParams;
  return <RegistrationCartExperience key={typeof event === 'string' ? event : 'events'} initialEventSlug={typeof event === 'string' ? event : undefined} />;
}
