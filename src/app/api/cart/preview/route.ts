import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/features/auth/dal';
import {
  cartCheckoutInputSchema,
  CheckoutValidationError,
  validateAndPriceCartCheckout,
} from '@/features/registration/checkout-service';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const session = await verifySession();
  if (!session.isAuth || !session.userId) {
    return NextResponse.json({ error: 'Please sign in to validate cart pricing.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = cartCheckoutInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid cart data.' },
        { status: 400 }
      );
    }

    const res = await validateAndPriceCartCheckout(session.userId, parsed.data);
    return NextResponse.json({
      valid: true,
      breakdown: res.breakdown,
    });
  } catch (err) {
    if (err instanceof CheckoutValidationError) {
      return NextResponse.json(
        { error: err.message, code: err.code },
        { status: err.statusCode }
      );
    }
    const message = err instanceof Error ? err.message : 'Unable to validate cart.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
