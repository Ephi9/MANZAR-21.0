import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/admin-auth';
import { prisma } from '@/lib/db';
import { readPaymentMetadata } from '@/features/payments/manual-policy';

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!await verifyAdminSession(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await context.params;
  const payment = await prisma.payment.findUnique({ where: { id }, select: { metadata: true } });
  const proof = readPaymentMetadata(payment?.metadata).proofUrl;
  if (typeof proof !== 'string') return NextResponse.json({ error: 'Proof not found' }, { status: 404 });
  const match = /^data:(image\/(?:png|jpeg|webp)|application\/pdf);base64,([A-Za-z0-9+/=]+)$/.exec(proof);
  if (match) return new NextResponse(new Uint8Array(Buffer.from(match[2], 'base64')), { headers: { 'Content-Type': match[1], 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
  try {
    const url = new URL(proof);
    if (url.protocol === 'https:' && url.hostname.endsWith('.blob.vercel-storage.com')) return NextResponse.redirect(url);
  } catch { /* Only generated data URIs or the configured blob provider are accepted. */ }
  return NextResponse.json({ error: 'Unsupported proof location' }, { status: 400 });
}
