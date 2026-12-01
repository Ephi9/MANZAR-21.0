import { z } from 'zod';

export const merchStatusSchema = z.enum(['PENDING', 'VERIFIED', 'COLLECTED', 'CANCELLED']);

export const merchOrderSchema = z.object({
  items: z.array(z.object({
    product: z.object({ id: z.string().min(1).max(150), name: z.string().min(1).max(200), price: z.number().finite().nonnegative(), category: z.enum(['tees', 'hoodies']) }).passthrough(),
    size: z.enum(['S', 'M', 'L', 'XL', 'XXL']), quantity: z.number().int().min(1).max(100),
  }).passthrough()).min(1).max(100),
  subtotal: z.number().finite().nonnegative(), comboDiscount: z.number().finite().nonnegative().default(0),
  couponDiscount: z.number().finite().nonnegative().default(0), appliedCoupon: z.string().max(100).nullable().optional(),
  total: z.number().finite().nonnegative(), name: z.string().trim().min(1).max(150), roll: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(150), phone: z.string().trim().min(8).max(30),
  pickupDay: z.string().trim().max(200).optional(), transactionRef: z.string().trim().max(100).nullable().optional(),
  paymentProofBase64: z.string().max(7 * 1024 * 1024).optional(),
});
export type MerchOrderInput = z.infer<typeof merchOrderSchema>;
