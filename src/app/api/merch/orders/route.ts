import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/session';
import { prisma } from '@/lib/db';
import { SESSION_COOKIE_NAME } from '@/lib/constants';
import { orderRateLimiter, getClientIp } from '@/lib/rate-limit';
import { readMerchOrderRequest } from '@/features/merch/request';
import { createMerchOrder } from '@/features/merch/service';

export const dynamic = 'force-dynamic';

async function getSessionUser() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!sessionCookie) return null;

    const payload = await decrypt(sessionCookie);
    if (!payload?.userId) return null;

    return await prisma.user.findUnique({
      where: { id: payload.userId as string },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        college: true,
        role: true,
      },
    });
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = await getSessionUser();
    const { searchParams } = new URL(request.url);
    const queryEmail = searchParams.get('email');

    // If user is logged in, fetch orders tied to their userId or email
    if (user) {
      const orders = await prisma.merchOrder.findMany({
        where: {
          OR: [
            { userId: user.id },
            { customerEmail: { equals: user.email, mode: 'insensitive' } },
          ],
        },
        orderBy: { createdAt: 'desc' },
      });

      return NextResponse.json({ orders, user });
    }

    // If not logged in but email query is supplied, lookup by email (sanitized for public guest view)
    if (queryEmail) {
      const cleanEmail = queryEmail.trim().slice(0, 100);
      const rawOrders = await prisma.merchOrder.findMany({
        where: {
          customerEmail: { equals: cleanEmail, mode: 'insensitive' },
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
      });

      // Sanitize sensitive financial screenshot payloads and mask contact numbers for public lookup
      const sanitizedOrders = rawOrders.map((o) => ({
        ...o,
        paymentProofUrl: o.paymentProofUrl ? '[UPLOADED_VERIFIED]' : '',
        customerPhone: o.customerPhone
          ? o.customerPhone.replace(/(\d{2,3})\d{4,5}(\d{2,3})/, '$1****$2')
          : '',
      }));

      return NextResponse.json({ orders: sanitizedOrders, user: null });
    }

    return NextResponse.json({ orders: [], user: null });
  } catch (err: any) {
    console.error('Error fetching merch orders:', err);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try { await orderRateLimiter.check(20, getClientIp(request)); }
  catch { return NextResponse.json({ error: 'Too many requests. Please retry shortly.' }, { status: 429 }); }
  try {
    const { input, paymentProofUrl } = await readMerchOrderRequest(request);
    const sessionUser = await getSessionUser();
    const order = await createMerchOrder(input, paymentProofUrl, sessionUser?.id ?? null);
    return NextResponse.json({ success: true, order, orderNumber: order.orderNumber, paymentProofUrl });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to place order. Please retry without paying again.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

