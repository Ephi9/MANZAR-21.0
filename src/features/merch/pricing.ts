import { MERCH_PRODUCTS } from '@/data/merch-data';
import type { MerchOrderInput } from './schemas';

export function quoteMerchOrder(input: MerchOrderInput) {
  let subtotal = 0;
  let tees = 0;
  let hoodies = 0;
  let teeSubtotal = 0;
  for (const item of input.items) {
    const product = MERCH_PRODUCTS.find((p) => p.id === item.product.id);
    const custom = /^custom-a4-(black|white)-[a-z0-9]+$/.test(item.product.id);
    if (!product && !custom) throw new Error('Unknown merchandise product. Refresh your cart.');
    const price = product?.price ?? 300;
    const category = product?.category ?? 'tees';
    if (item.product.price !== price || item.product.category !== category) throw new Error('Product pricing changed. Refresh your cart before paying.');
    subtotal += price * item.quantity;
    if (category === 'tees') { tees += item.quantity; teeSubtotal += price * item.quantity; }
    else hoodies += item.quantity;
  }
  const discount = Math.min(hoodies, tees) * 149 + (tees >= 3 ? Math.round(teeSubtotal * 0.1) : 0);
  const total = Math.max(0, subtotal - discount);
  if (input.subtotal !== subtotal || input.comboDiscount !== discount || input.couponDiscount !== 0 || input.appliedCoupon || input.total !== total) throw new Error('Order total does not match server pricing. Refresh your cart.');
  return { subtotal, discount, total };
}
