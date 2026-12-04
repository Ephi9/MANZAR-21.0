import { Metadata } from 'next';
import { verifySession } from '@/features/auth/dal';
import { getRegistrationCartState } from '@/features/registration/cart-state';
import { RegistrationCartExperience, type CartStateResponse } from '@/components/registration/RegistrationCartExperience';

export const metadata: Metadata = {
  title: 'Event Registration & Pro Nite Pass | MANZAR 21.0',
  description:
    'Register for individual and group MANZAR 21.0 competitions, unlock tiered Pro Nite discounts, verify institutional eligibility, and receive individual entry QR passes.',
};

export default async function CartPage({ searchParams }: { searchParams: Promise<{ event?: string }> }) {
  const { event } = await searchParams;
  let initialState: CartStateResponse | undefined;
  const session = await verifySession();
  if (session.isAuth && session.userId) {
    try {
      const state = await getRegistrationCartState(session.userId);
      if (state.authenticated) initialState = state;
    } catch {
      // Fall back to the client loader if registration data is temporarily unavailable.
    }
  }

  return <RegistrationCartExperience key={typeof event === 'string' ? event : 'events'} initialEventSlug={typeof event === 'string' ? event : undefined} initialState={initialState} />;
}
