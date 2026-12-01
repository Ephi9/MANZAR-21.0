import 'server-only';
import { randomBytes } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';
import { generateQRToken } from '@/lib/qr';
import { storeVerificationDocument } from '@/infrastructure/storage/documents';
import { assertReviewablePayment, MANUAL_UPI_PROVIDER, manualProofSchema, manualReviewSchema, readPaymentMetadata } from './manual-policy';
import { assertDatabaseOperation } from '@/infrastructure/database/policy';

export async function submitManualPaymentProof(userId: string, input: unknown, file: File) {
  const data = manualProofSchema.parse(input);
  assertDatabaseOperation('Payment', 'update', process.env.DATABASE_URL, process.env.MANZAR_ALLOW_REMOTE_WRITES === 'true');
  if (file.size > 5 * 1024 * 1024 || file.size === 0) throw new Error('Upload a nonempty proof up to 5 MB.');
  const payment = await prisma.payment.findFirstOrThrow({
    where: { checkoutOrderId: data.checkoutOrderId, userId, provider: MANUAL_UPI_PROVIDER },
    orderBy: { createdAt: 'desc' },
    include: { checkoutOrder: true },
  });
  if (!['PENDING', 'FAILED'].includes(payment.status) || payment.checkoutOrder?.status !== 'PENDING_PAYMENT') {
    throw new Error('This order is not awaiting payment proof.');
  }
  const stored = await storeVerificationDocument({ buffer: Buffer.from(await file.arrayBuffer()), fileName: `payment-${payment.id}-${randomBytes(8).toString('hex')}`, mimeType: file.type });
  await prisma.$transaction(async (tx) => {
    const claimed = await tx.payment.updateMany({
      where: { id: payment.id, status: payment.status, updatedAt: payment.updatedAt },
      data: {
        status: 'PENDING', failureReason: null,
        metadata: { ...readPaymentMetadata(payment.metadata), reviewState: 'PROOF_SUBMITTED', proofUrl: stored.url, transactionRef: data.transactionRef, submittedAt: new Date().toISOString() } as Prisma.InputJsonValue,
      },
    });
    if (claimed.count !== 1) throw new Error('Payment changed during submission. Refresh and retry.');
    await tx.auditLog.create({
      data: { entity: 'Payment', entityId: payment.id, action: 'UPI_PROOF_SUBMITTED', performedBy: userId,
        oldValues: payment.metadata ?? Prisma.JsonNull, newValues: { proofUrl: stored.url, transactionRef: data.transactionRef } },
    });
  });
  return { paymentId: payment.id, status: 'PROOF_SUBMITTED' as const };
}

export async function reviewManualPayment(adminId: string, input: unknown) {
  const data = manualReviewSchema.parse(input);
  return prisma.$transaction(async (tx) => {
    const admin = await tx.user.findFirst({ where: { id: adminId, role: 'ADMIN', deletedAt: null }, select: { id: true } });
    if (!admin) throw new Error('Admin access required.');
    const payment = await tx.payment.findUniqueOrThrow({ where: { id: data.paymentId }, include: { checkoutOrder: true } });
    if (payment.provider === MANUAL_UPI_PROVIDER && payment.status === 'SUCCEEDED' && data.approved) return { status: 'ALREADY_VERIFIED' };
    assertReviewablePayment(payment);
    const order = payment.checkoutOrder;
    if (!order || order.status !== 'PENDING_PAYMENT' || !payment.amount.equals(order.totalAmount)) throw new Error('Order or payment amount is not valid for review.');
    const registrations = await tx.registration.findMany({ where: { checkoutOrderId: order.id } });
    if (!registrations.length || registrations.some((r) => r.status !== 'PENDING' || r.deletedAt)) throw new Error('Order contains inactive registrations. Review it before accepting payment.');

    await tx.payment.update({ where: { id: payment.id }, data: {
      status: data.approved ? 'SUCCEEDED' : 'FAILED', failureReason: data.approved ? null : data.reason,
      ...(data.approved ? { providerPaymentId: `upi:${String(readPaymentMetadata(payment.metadata).transactionRef).trim().toUpperCase()}` } : {}),
      metadata: { ...readPaymentMetadata(payment.metadata), reviewState: data.approved ? 'VERIFIED' : 'REJECTED', reviewedBy: adminId, reviewedAt: new Date().toISOString() } as Prisma.InputJsonValue,
    } });

    if (data.approved) {
      const counts = new Map<string, number>();
      for (const reg of registrations) counts.set(reg.eventId, (counts.get(reg.eventId) ?? 0) + 1);
      for (const [eventId, count] of counts) {
        const event = await tx.event.findUniqueOrThrow({ where: { id: eventId } });
        const reserved = await tx.event.updateMany({
          where: { id: eventId, status: 'PUBLISHED', capacity: event.capacity, soldCount: { lte: event.capacity - count } },
          data: { soldCount: { increment: count } },
        });
        if (reserved.count !== 1) throw new Error('Event capacity is unavailable. Do not approve; reconcile this payment manually.');
      }
      await tx.checkoutOrder.update({ where: { id: order.id }, data: { status: 'PAID', paidAt: new Date() } });
      await tx.registration.updateMany({ where: { checkoutOrderId: order.id }, data: { status: 'CONFIRMED', expiresAt: null } });
      for (const reg of registrations) {
        const ticket = await tx.ticket.findFirst({ where: { registrationId: reg.id, status: { not: 'REVOKED' } } });
        if (!ticket) await tx.ticket.create({ data: { registrationId: reg.id, ticketCode: `MNZ21-${randomBytes(8).toString('hex').toUpperCase()}`, qrToken: generateQRToken(), status: 'VALID' } });
      }
    }
    await tx.auditLog.create({ data: { entity: 'Payment', entityId: payment.id, performedBy: adminId, action: data.approved ? 'UPI_VERIFIED' : 'UPI_REJECTED', oldValues: { status: payment.status }, newValues: { status: data.approved ? 'SUCCEEDED' : 'FAILED', reason: data.reason ?? null } } });
    return { status: data.approved ? 'VERIFIED' : 'REJECTED' };
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
}
