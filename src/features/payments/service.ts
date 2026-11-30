import 'server-only';
import { prisma } from '@/lib/db';
import { randomBytes } from 'crypto';
import { generateQRToken } from '@/lib/qr';
import { TicketStatus } from '@prisma/client';
import Razorpay from 'razorpay';

export async function createRazorpayOrder({ registrationId, userId }: { registrationId: string; userId: string }) {
  const registration = await prisma.registration.findUnique({
    where: { id: registrationId, userId },
    include: { event: true },
  });

  if (!registration) throw new Error('Registration not found');
  if (registration.status !== 'PENDING') throw new Error('Registration is not pending');
  
  const amountInPaise = Math.round(Number(registration.event.registrationFee) * 100);
  const keyId = process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder';
  const keySecret = process.env.RAZORPAY_KEY_SECRET || 'rzp_secret_placeholder';

  let orderId = `order_${randomBytes(8).toString('hex')}`;

  try {
    if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
      const razorpay = new Razorpay({
        key_id: keyId,
        key_secret: keySecret,
      });

      const order = await razorpay.orders.create({
        amount: amountInPaise,
        currency: 'INR',
        receipt: `rcpt_${registration.id.substring(0, 8)}`,
        notes: {
          registrationId,
          userId,
        },
      });
      orderId = order.id;
    }
  } catch (error) {
    console.warn('Razorpay API offline / mock mode:', error);
  }

  const idempotencyKey = `pay_${registrationId}_${Date.now()}`;

  await prisma.payment.upsert({
    where: { idempotencyKey },
    update: {},
    create: {
      registrationId,
      userId,
      amount: registration.event.registrationFee,
      currency: 'INR',
      status: 'PENDING',
      provider: 'RAZORPAY',
      providerOrderId: orderId,
      idempotencyKey,
    },
  });

  return {
    orderId,
    amount: amountInPaise,
    currency: 'INR',
    keyId,
  };
}

interface FulfillPaymentParams {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  amountPaid: number;
  source: string;
}

export async function fulfillPayment({ razorpayOrderId, razorpayPaymentId, amountPaid, source }: FulfillPaymentParams) {
  return prisma.$transaction(async (tx) => {
    const payment = await tx.payment.findFirst({
      where: { providerOrderId: razorpayOrderId },
      include: {
        registration: {
          include: {
            event: true,
            tickets: true,
          },
        },
      },
    });

    if (!payment) throw new Error('Payment record not found');
    if (!payment.registration) throw new Error('Payment registration not found');
    if (payment.status === 'SUCCEEDED') {
      return { status: 'ALREADY_FULFILLED', ticketId: payment.registration.tickets[0]?.id };
    }

    await tx.payment.update({
      where: { id: payment.id },
      data: {
        status: 'SUCCEEDED',
        providerPaymentId: razorpayPaymentId,
      },
    });

    if (payment.registrationId) {
      await tx.registration.update({
        where: { id: payment.registrationId },
        data: {
          status: 'CONFIRMED',
          expiresAt: null,
        },
      });
    }

    const ticketCode = `MNZ-${payment.registration.event.slug.substring(0, 4).toUpperCase()}-${randomBytes(3).toString('hex').toUpperCase()}`;
    const qrToken = generateQRToken();

    const ticket = await tx.ticket.create({
      data: {
        registrationId: payment.registrationId!,
        status: TicketStatus.VALID,
        ticketCode,
        qrToken,
      },
    });

    await tx.event.update({
      where: { id: payment.registration.eventId },
      data: { soldCount: { increment: 1 } },
    });

    await tx.auditLog.create({
      data: {
        entity: 'Payment',
        entityId: payment.id,
        action: 'PAYMENT_FULFILLED',
        performedBy: payment.userId,
        newValues: { razorpayOrderId, razorpayPaymentId, source, amountPaid, ticketId: ticket.id },
      },
    });

    return { status: 'FULFILLED', ticketId: ticket.id };
  });
}
