import 'server-only';
import { prisma } from '@/lib/db';
import { randomBytes } from 'crypto';
import { generateQRToken } from '@/lib/qr';
import { TicketStatus } from '@prisma/client';

// Keep the legacy action signature without creating any new gateway orders.
export async function createRazorpayOrder(params: { registrationId: string; userId: string }) {
  void params;
  throw new Error('New payments use UPI proof submission and admin verification. Open the registration cart.');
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
