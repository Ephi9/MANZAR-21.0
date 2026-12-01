import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/admin-auth';
import { reviewManualPayment } from '@/features/payments/manual-service';
import { revalidatePath } from 'next/cache';

export async function POST(request: NextRequest) {
  const session = await verifyAdminSession(request);
  if (!session) return NextResponse.json({ error: 'Admin access required.' }, { status: 401 });
  try {
    const result = await reviewManualPayment(session.userId, await request.json());
    for (const route of ['/admin/payments', '/admin/registrations', '/dashboard', '/tickets', '/cart']) revalidatePath(route);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Review failed.' }, { status: 400 });
  }
}
