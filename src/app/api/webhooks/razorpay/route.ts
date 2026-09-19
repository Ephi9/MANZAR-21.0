import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { fulfillPayment } from '@/features/payments/service';
import { prisma } from '@/lib/db';

export async function POST(req: NextRequest) {
  const bodyText = await req.text();
  const signature = req.headers.get('x-razorpay-signature');
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

  if (!signature || !secret) {
    return NextResponse.json({ error: 'Missing signature or webhook secret' }, { status: 400 });
  }

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(bodyText)
    .digest('hex');

  const expectedBuffer = Buffer.from(expectedSignature);
  const signatureBuffer = Buffer.from(signature);

  const isAuthentic =
    expectedBuffer.length === signatureBuffer.length &&
    crypto.timingSafeEqual(expectedBuffer, signatureBuffer);

  if (!isAuthentic) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const payload = JSON.parse(bodyText);
  const event = payload.event || 'unknown';
  
  // Idempotency check
  const eventId = req.headers.get('x-razorpay-event-id') || `evt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const existing = await prisma.processedWebhook.findUnique({
    where: { eventId },
  });
  if (existing) {
    return NextResponse.json({ status: 'already_processed' }, { status: 200 });
  }
  
  await prisma.processedWebhook.create({
    data: { eventId, eventType: event },
  });

  if (event === 'order.paid' || event === 'payment.captured') {
    const payment = payload.payload?.payment?.entity;
    const orderId = payment?.order_id;
    const paymentId = payment?.id;
    const amountPaid = payment?.amount ? payment.amount / 100 : 0;

    if (orderId && paymentId) {
      try {
        await fulfillPayment({
          razorpayOrderId: orderId,
          razorpayPaymentId: paymentId,
          amountPaid,
          source: 'WEBHOOK',
        });
      } catch (error) {
        console.error('Webhook fulfillPayment error:', error);
      }
    }
  }

  return NextResponse.json({ status: 'ok' }, { status: 200 });
}
