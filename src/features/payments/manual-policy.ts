import { z } from 'zod';

export const MANUAL_UPI_PROVIDER = 'MANUAL_UPI';
export const REGISTRATION_UPI_INSTRUCTIONS = {
  qrPath: '/payments/registration-sbi-qr.png',
  upiId: 'instituteofchemicaltechnology@sbi',
};
export const manualProofSchema = z.object({
  checkoutOrderId: z.string().uuid(),
  transactionRef: z.string().trim().min(6).max(80),
});
export const manualReviewSchema = z.object({
  paymentId: z.string().uuid(),
  approved: z.boolean(),
  reason: z.string().trim().max(500).optional(),
}).refine((input) => input.approved || Boolean(input.reason), { message: 'A rejection reason is required.' });

export function readPaymentMetadata(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

export function assertReviewablePayment(payment: { provider: string; status: string; metadata: unknown }) {
  const metadata = readPaymentMetadata(payment.metadata);
  if (payment.provider !== MANUAL_UPI_PROVIDER || payment.status !== 'PENDING' || metadata.reviewState !== 'PROOF_SUBMITTED' || typeof metadata.proofUrl !== 'string' || !metadata.proofUrl || typeof metadata.transactionRef !== 'string' || !metadata.transactionRef.trim()) {
    throw new Error('Only a pending UPI payment with submitted proof can be reviewed.');
  }
}
