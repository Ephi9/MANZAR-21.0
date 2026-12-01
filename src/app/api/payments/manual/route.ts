import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/features/auth/dal';
import { prisma } from '@/lib/db';
import { submitManualPaymentProof } from '@/features/payments/manual-service';
import { MANUAL_UPI_PROVIDER, readPaymentMetadata } from '@/features/payments/manual-policy';
import { orderRateLimiter, getClientIp } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await verifySession();
  if (!session.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const payments = await prisma.payment.findMany({ where: { userId: session.userId, provider: MANUAL_UPI_PROVIDER, status: { in: ['PENDING', 'FAILED'] }, checkoutOrder: { status: 'PENDING_PAYMENT' } }, include: { checkoutOrder: true }, orderBy: { createdAt: 'desc' } });
  const config = await prisma.siteContent.findUnique({ where: { key: 'manual_upi_payment' } });
  const value = readPaymentMetadata(config?.value);
  const instructions = typeof value.qrPath === 'string' && /^\/[\w/.-]+\.(png|jpe?g|webp)$/.test(value.qrPath) && typeof value.upiId === 'string' && /^[\w.-]+@[\w.-]+$/.test(value.upiId)
    ? { qrPath: value.qrPath, upiId: value.upiId } : null;
  return NextResponse.json({ instructions, orders: payments.map((p) => ({ checkoutOrderId: p.checkoutOrderId, orderNumber: p.checkoutOrder?.orderNumber, amount: p.amount.toString(), reviewState: readPaymentMetadata(p.metadata).reviewState ?? 'AWAITING_PROOF', reason: p.failureReason })) }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: NextRequest) {
  const session = await verifySession();
  if (!session.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try { await orderRateLimiter.check(20, getClientIp(request)); }
  catch { return NextResponse.json({ error: 'Too many uploads. Try again shortly.' }, { status: 429 }); }
  try {
    const form = await request.formData();
    const file = form.get('proof');
    if (!(file instanceof File) || file.size > 5 * 1024 * 1024) return NextResponse.json({ error: 'Upload a payment screenshot up to 5 MB.' }, { status: 400 });
    const result = await submitManualPaymentProof(session.userId, { checkoutOrderId: form.get('checkoutOrderId'), transactionRef: form.get('transactionRef') }, file);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'Unable to submit proof. Check the file, reference, and pending order, then retry.' }, { status: 400 });
  }
}
