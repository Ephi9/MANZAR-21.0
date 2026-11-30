import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { verifySession } from '@/features/auth/dal';
import { prisma } from '@/lib/db';
import { fulfillPayment } from '@/features/payments/service';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const session = await verifySession();
  if (!session.isAuth || !session.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const razorpay_order_id = String(body?.razorpay_order_id || '').trim();
    const razorpay_payment_id = String(body?.razorpay_payment_id || '').trim();
    const razorpay_signature = String(body?.razorpay_signature || '').trim();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: 'Missing payment verification parameters.' },
        { status: 400 }
      );
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json(
        { error: 'Payment gateway secret is not configured.' },
        { status: 500 }
      );
    }

    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const expectedBuf = Buffer.from(generatedSignature);
    const sigBuf = Buffer.from(razorpay_signature);
    const validSig =
      expectedBuf.length === sigBuf.length &&
      crypto.timingSafeEqual(expectedBuf, sigBuf);

    if (!validSig) {
      return NextResponse.json(
        { error: 'Invalid payment signature. Transaction rejected.' },
        { status: 400 }
      );
    }

    // Verify payment belongs to authenticated user
    const paymentRecord = await prisma.payment.findUnique({
      where: { providerOrderId: razorpay_order_id },
      select: { id: true, userId: true, amount: true, checkoutOrderId: true },
    });

    if (!paymentRecord) {
      return NextResponse.json({ error: 'Payment order not found.' }, { status: 404 });
    }
    if (paymentRecord.userId !== session.userId && session.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Forbidden: You do not own this checkout order.' },
        { status: 403 }
      );
    }

    const result = await fulfillPayment({
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      amountPaid: Number(paymentRecord.amount),
      source: 'CLIENT_VERIFY',
    });

    const tickets = paymentRecord.checkoutOrderId
      ? await prisma.ticket.findMany({
          where: { registration: { checkoutOrderId: paymentRecord.checkoutOrderId } },
          include: {
            registration: {
              include: {
                user: { select: { name: true, email: true } },
                event: { select: { title: true, slug: true } },
              },
            },
          },
        })
      : [];

    return NextResponse.json({
      success: true,
      status: result.status,
      tickets: tickets.map((t) => ({
        ticketId: t.id,
        ticketCode: t.ticketCode,
        participantName: t.registration.user.name,
        participantEmail: t.registration.user.email,
        eventTitle: t.registration.event.title,
        eventSlug: t.registration.event.slug,
      })),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Payment verification failed.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
