import 'server-only';
import { prisma } from '@/lib/db';
import { recordMerchBackupSnapshot } from '@/lib/merch-backup-pool';
import { randomBytes } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { quoteMerchOrder } from './pricing';
import { merchStatusSchema, type MerchOrderInput } from './schemas';

export async function createMerchOrder(input: MerchOrderInput, paymentProofUrl: string, userId: string | null) {
  const quote = quoteMerchOrder(input);
  let linkedUserId = userId;
  if (!linkedUserId) {
    const user = await prisma.user.findFirst({ where: { email: { equals: input.email, mode: 'insensitive' } }, select: { id: true } }).catch(() => null);
    linkedUserId = user?.id ?? null;
  }
  const data = {
    orderNumber: `MNZ-21-${randomBytes(6).toString('hex').toUpperCase()}`, userId: linkedUserId,
    customerName: input.name, customerRoll: input.roll, customerPhone: input.phone, customerEmail: input.email.toLowerCase(),
    pickupDay: input.pickupDay || 'Pickup at ICT or Porter by yourself', items: input.items as unknown as Prisma.InputJsonValue,
    subtotal: quote.subtotal, comboDiscount: quote.discount, couponDiscount: 0, appliedCoupon: null,
    totalAmount: quote.total, status: 'PENDING' as const, paymentProofUrl, transactionRef: input.transactionRef || null,
  };
  try {
    const order = await prisma.merchOrder.create({ data });
    await recordMerchBackupSnapshot({ ...order, subtotal: Number(order.subtotal), comboDiscount: Number(order.comboDiscount), couponDiscount: Number(order.couponDiscount), totalAmount: Number(order.totalAmount) }, 'CREATED');
    return order;
  } catch {
    // Keep the existing backup-pool recovery path if the primary table is unavailable.
    const fallback = { ...data, items: input.items, createdAt: new Date().toISOString() };
    const backup = await recordMerchBackupSnapshot(fallback, 'CREATED');
    if (!backup.auditSaved && !backup.contentSaved) throw new Error('Unable to save the order or its backup. Retry without paying again.');
    return { ...fallback, id: `backup-${data.orderNumber}` };
  }
}

export async function updateMerchOrderStatus(id: string, rawStatus: unknown, actorId: string) {
  const status = merchStatusSchema.parse(rawStatus);
  return prisma.$transaction(async (tx) => {
    const previous = await tx.merchOrder.findUniqueOrThrow({ where: { id } });
    const order = await tx.merchOrder.update({ where: { id }, data: { status } });
    await tx.auditLog.create({
      data: {
        entity: 'MerchOrder', entityId: id, action: status === 'CANCELLED' ? 'ORDER_CANCELLED' : 'ORDER_STATUS_UPDATED', performedBy: actorId,
        oldValues: { status: previous.status }, newValues: { status: order.status },
      },
    });
    return order;
  }).then(async (order) => {
    await recordMerchBackupSnapshot({ ...order, subtotal: Number(order.subtotal), comboDiscount: Number(order.comboDiscount), couponDiscount: Number(order.couponDiscount), totalAmount: Number(order.totalAmount) }, 'STATUS_UPDATED');
    return order;
  });
}
