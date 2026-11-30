import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/features/auth/dal';
import {
  cartCheckoutInputSchema,
  CheckoutValidationError,
  createCartCheckoutOrder,
  markCheckoutPaymentFailed,
} from '@/features/registration/checkout-service';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const session = await verifySession();
  if (!session.isAuth || !session.userId) {
    return NextResponse.json(
      { error: 'Please sign in before checking out.' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    if (body?.action === 'mark_failed') {
      await markCheckoutPaymentFailed({
        checkoutOrderId: body.checkoutOrderId ? String(body.checkoutOrderId) : undefined,
        razorpayOrderId: body.razorpayOrderId ? String(body.razorpayOrderId) : undefined,
        reason: body.reason ? String(body.reason) : undefined,
        cancelled: Boolean(body.cancelled),
      });
      return NextResponse.json({ success: true });
    }

    const parsed = cartCheckoutInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Please complete all required registration fields.' },
        { status: 400 }
      );
    }

    const result = await createCartCheckoutOrder(session.userId, parsed.data);
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof CheckoutValidationError) {
      return NextResponse.json(
        { error: err.message, code: err.code },
        { status: err.statusCode }
      );
    }
    const message = err instanceof Error ? err.message : 'Checkout failed.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
