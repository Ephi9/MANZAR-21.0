import { Metadata } from 'next';
import { getMerchOrdersAdmin } from '@/features/admin/service';
import { MerchAdminClient } from './MerchAdminClient';

export const metadata: Metadata = {
  title: 'Merchandise Orders & Screenshots | MANZAR 21.0 Admin',
  description: 'Manage festival merchandise orders, inspect UPI payment proof screenshots, and track pickup collections.',
};

export const dynamic = 'force-dynamic';

export default async function AdminMerchPage() {
  const rawOrders = await getMerchOrdersAdmin();

  // Serialize orders for client
  const serializedOrders = rawOrders.map((o) => ({
    ...o,
    subtotal: Number(o.subtotal || 0),
    comboDiscount: Number(o.comboDiscount || 0),
    couponDiscount: Number(o.couponDiscount || 0),
    totalAmount: Number(o.totalAmount || 0),
    createdAt: o.createdAt.toISOString(),
  }));

  return <MerchAdminClient initialOrders={serializedOrders} />;
}

