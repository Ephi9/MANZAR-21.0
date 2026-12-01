import 'server-only';
import { prisma } from '@/lib/db';

export interface MerchOrderBackupPayload {
  id?: string;
  orderNumber: string;
  userId?: string | null;
  customerName: string;
  customerRoll: string;
  customerPhone: string;
  customerEmail: string;
  pickupDay: string;
  items: unknown;
  subtotal: number;
  comboDiscount: number;
  couponDiscount: number;
  appliedCoupon?: string | null;
  totalAmount: number;
  status: string;
  paymentProofUrl: string;
  transactionRef?: string | null;
  notes?: string | null;
  createdAt?: string | Date;
}

const BACKUP_AUDIT_ENTITY = 'MerchOrderBackupPool';
const BACKUP_CONTENT_PREFIX = 'merch_backup_order_';

/**
 * Writes an immutable redundant snapshot of a merchandise order + transaction UTR
 * + payment proof image into both AuditLog and SiteContent backup pool.
 * Never overwrites or removes existing MerchOrder records.
 */
export async function recordMerchBackupSnapshot(
  order: MerchOrderBackupPayload,
  action: 'CREATED' | 'STATUS_UPDATED' | 'RECOVERED' = 'CREATED'
): Promise<{ auditSaved: boolean; contentSaved: boolean }> {
  const snapshot = {
    orderNumber: order.orderNumber,
    primaryId: order.id || null,
    userId: order.userId || null,
    customerName: order.customerName,
    customerRoll: order.customerRoll,
    customerPhone: order.customerPhone,
    customerEmail: order.customerEmail,
    pickupDay: order.pickupDay,
    items: order.items,
    subtotal: Number(order.subtotal || 0),
    comboDiscount: Number(order.comboDiscount || 0),
    couponDiscount: Number(order.couponDiscount || 0),
    appliedCoupon: order.appliedCoupon || null,
    totalAmount: Number(order.totalAmount || 0),
    status: order.status || 'PENDING',
    paymentProofUrl: order.paymentProofUrl,
    transactionRef: order.transactionRef || null,
    notes: order.notes || null,
    createdAt:
      order.createdAt instanceof Date
        ? order.createdAt.toISOString()
        : order.createdAt || new Date().toISOString(),
    backedUpAt: new Date().toISOString(),
  };

  let auditSaved = false;
  let contentSaved = false;

  try {
    await prisma.auditLog.create({
      data: {
        entity: BACKUP_AUDIT_ENTITY,
        entityId: order.orderNumber,
        action: `MERCH_ORDER_${action}`,
        newValues: snapshot as unknown as object,
        performedBy: order.userId || null,
      },
    });
    auditSaved = true;
  } catch (err) {
    console.warn('Merch backup pool AuditLog write warning:', err);
  }

  try {
    await prisma.siteContent.upsert({
      where: { key: `${BACKUP_CONTENT_PREFIX}${order.orderNumber}` },
      create: {
        key: `${BACKUP_CONTENT_PREFIX}${order.orderNumber}`,
        value: snapshot as unknown as object,
        updatedBy: order.userId || 'merch-checkout',
      },
      update: {
        value: snapshot as unknown as object,
        updatedBy: order.userId || 'merch-checkout',
      },
    });
    contentSaved = true;
  } catch (err) {
    console.warn('Merch backup pool SiteContent write warning:', err);
  }

  return { auditSaved, contentSaved };
}

/**
 * Reads primary MerchOrder rows alongside all backup pool records (SiteContent + AuditLog)
 * and returns a unified, deduplicated view without modifying any existing records.
 */
export async function getMerchBackupPoolSnapshot() {
  const [primaryOrders, contentBackups, auditBackups] = await Promise.all([
    prisma.merchOrder.findMany({
      orderBy: { createdAt: 'desc' },
    }),
    prisma.siteContent.findMany({
      where: { key: { startsWith: BACKUP_CONTENT_PREFIX } },
      orderBy: { updatedAt: 'desc' },
    }),
    prisma.auditLog.findMany({
      where: { entity: BACKUP_AUDIT_ENTITY },
      orderBy: { createdAt: 'desc' },
      take: 500,
    }),
  ]);

  const primaryByOrderNumber = new Map<string, any>();
  for (const o of primaryOrders) {
    primaryByOrderNumber.set(o.orderNumber, {
      ...o,
      subtotal: Number(o.subtotal || 0),
      comboDiscount: Number(o.comboDiscount || 0),
      couponDiscount: Number(o.couponDiscount || 0),
      totalAmount: Number(o.totalAmount || 0),
      createdAt: o.createdAt.toISOString(),
      updatedAt: o.updatedAt.toISOString(),
      source: 'primary',
    });
  }

  const backupByOrderNumber = new Map<string, any>();
  for (const row of contentBackups) {
    const val = row.value as Record<string, any> | null;
    if (val?.orderNumber && !backupByOrderNumber.has(val.orderNumber)) {
      backupByOrderNumber.set(val.orderNumber, val);
    }
  }
  for (const log of auditBackups) {
    const val = log.newValues as Record<string, any> | null;
    if (val?.orderNumber && !backupByOrderNumber.has(val.orderNumber)) {
      backupByOrderNumber.set(val.orderNumber, val);
    }
  }

  const missingInPrimary: any[] = [];
  for (const [orderNumber, snap] of backupByOrderNumber.entries()) {
    if (!primaryByOrderNumber.has(orderNumber)) {
      missingInPrimary.push({ ...snap, source: 'backup_pool_only' });
    }
  }

  return {
    exportedAt: new Date().toISOString(),
    primaryCount: primaryOrders.length,
    backupPoolCount: backupByOrderNumber.size,
    missingInPrimaryCount: missingInPrimary.length,
    orders: Array.from(primaryByOrderNumber.values()),
    backupOnlyOrders: missingInPrimary,
  };
}

/**
 * Safely restores any order present in the backup pool that is missing from MerchOrder.
 * Existing MerchOrder records are never overwritten.
 */
export async function restoreMissingMerchOrdersFromBackup() {
  const pool = await getMerchBackupPoolSnapshot();
  let restoredCount = 0;

  for (const snap of pool.backupOnlyOrders) {
    try {
      const existing = await prisma.merchOrder.findUnique({
        where: { orderNumber: snap.orderNumber },
      });
      if (existing) continue;

      await prisma.merchOrder.create({
        data: {
          orderNumber: snap.orderNumber,
          userId: snap.userId || null,
          customerName: String(snap.customerName || 'Delegate'),
          customerRoll: String(snap.customerRoll || 'N/A'),
          customerPhone: String(snap.customerPhone || 'N/A'),
          customerEmail: String(snap.customerEmail || 'unknown@manzar.local'),
          pickupDay: String(snap.pickupDay || 'Pickup at ICT or Porter by yourself'),
          items: snap.items || [],
          subtotal: Number(snap.subtotal || 0),
          comboDiscount: Number(snap.comboDiscount || 0),
          couponDiscount: Number(snap.couponDiscount || 0),
          appliedCoupon: snap.appliedCoupon || null,
          totalAmount: Number(snap.totalAmount || 0),
          status: (['PENDING', 'VERIFIED', 'COLLECTED', 'CANCELLED'].includes(snap.status)
            ? snap.status
            : 'PENDING') as any,
          paymentProofUrl: String(snap.paymentProofUrl || ''),
          transactionRef: snap.transactionRef || null,
          notes: snap.notes || 'Restored from MerchOrderBackupPool',
        },
      });
      restoredCount++;
    } catch (err) {
      console.warn(`Failed restoring backup order ${snap.orderNumber}:`, err);
    }
  }

  return {
    restoredCount,
    totalPrimaryAfter: pool.primaryCount + restoredCount,
  };
}
