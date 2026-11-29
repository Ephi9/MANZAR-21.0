import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/session';
import { prisma } from '@/lib/db';
import { SESSION_COOKIE_NAME } from '@/lib/constants';
import { orderRateLimiter, getClientIp } from '@/lib/rate-limit';
import { getStorageProvider } from '@/lib/storage';
import { recordMerchBackupSnapshot } from '@/lib/merch-backup-pool';

export const dynamic = 'force-dynamic';
// Raise Vercel serverless body limit from default 4.5MB to 6MB
// so multipart/form-data with a compressed JPEG proof (≤~1MB) fits.
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '6mb',
    },
  },
};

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
  try {
    await orderRateLimiter.check(20, getClientIp(request));
  } catch {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a moment before trying again.' },
      { status: 429 }
    );
  }

  try {
    const sessionUser = await getSessionUser();
    let bodyData: any = {};
    let paymentProofUrl = '';

    const contentType = request.headers.get('content-type') || '';

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('paymentScreenshot') as File | null;
      const rawPayload = formData.get('orderData') as string | null;

      if (rawPayload) {
        try {
          bodyData = JSON.parse(rawPayload);
        } catch {}
      }

      // Route payment proof through storage provider abstraction
      const storage = getStorageProvider();
      if (bodyData.paymentProofBase64) {
        if (storage.name !== 'inline-db') {
          const match = bodyData.paymentProofBase64.match(/^data:([^;]+);base64,(.+)$/);
          if (match) {
            const mimeType = match[1];
            const buffer = Buffer.from(match[2], 'base64');
            const uploaded = await storage.upload(buffer, `payment-${Date.now()}`, mimeType);
            paymentProofUrl = uploaded.url;
          } else {
            paymentProofUrl = bodyData.paymentProofBase64;
          }
        } else {
          paymentProofUrl = bodyData.paymentProofBase64;
        }
      } else if (file && file.size > 0) {
        const buffer = Buffer.from(await file.arrayBuffer());
        const mimeType = file.type || 'image/png';
        const uploaded = await storage.upload(buffer, file.name || 'payment-proof.png', mimeType);
        paymentProofUrl = uploaded.url;
      }
    } else {
      // JSON body
      bodyData = await request.json();
      if (bodyData.paymentProofBase64) {
        const storage = getStorageProvider();
        if (storage.name !== 'inline-db') {
          const match = bodyData.paymentProofBase64.match(/^data:([^;]+);base64,(.+)$/);
          if (match) {
            const mimeType = match[1];
            const buffer = Buffer.from(match[2], 'base64');
            const uploaded = await storage.upload(buffer, `payment-${Date.now()}`, mimeType);
            paymentProofUrl = uploaded.url;
          } else {
            paymentProofUrl = bodyData.paymentProofBase64;
          }
        } else {
          paymentProofUrl = bodyData.paymentProofBase64;
        }
      }
    }

    if (!paymentProofUrl) {
      return NextResponse.json(
        { error: 'Payment screenshot proof is required to confirm pre-order.' },
        { status: 400 }
      );
    }

    if (paymentProofUrl.length > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'Payment screenshot exceeds maximum size (5MB).' },
        { status: 400 }
      );
    }

    const {
      items,
      subtotal,
      comboDiscount = 0,
      couponDiscount = 0,
      appliedCoupon = null,
      total,
      name,
      roll,
      email,
      phone,
      pickupDay,
      transactionRef = null,
    } = bodyData;

    if (!items || !items.length || !email || !name || !roll || !phone) {
      return NextResponse.json(
        { error: 'Missing required order fields (items, name, roll, email, phone).' },
        { status: 400 }
      );
    }

    const orderNumber = `MNZ-21-${Math.floor(10000 + Math.random() * 90000)}`;
    let newOrder: any = null;

    try {
      let linkedUserId: string | null = sessionUser ? sessionUser.id : null;
      if (!linkedUserId && email) {
        try {
          const existingUser = await prisma.user.findFirst({
            where: { email: { equals: email.trim(), mode: 'insensitive' } },
            select: { id: true },
          });
          if (existingUser) {
            linkedUserId = existingUser.id;
          }
        } catch {
          // Ignore user lookup failure if DB is unreachable
        }
      }

      newOrder = await prisma.merchOrder.create({
        data: {
          orderNumber,
          userId: linkedUserId,
          customerName: name.trim(),
          customerRoll: roll.trim(),
          customerPhone: phone.trim(),
          customerEmail: email.trim().toLowerCase(),
          pickupDay: pickupDay || 'Pickup at ICT or Porter by yourself',
          items,
          subtotal: Number(subtotal),
          comboDiscount: Number(comboDiscount),
          couponDiscount: Number(couponDiscount),
          appliedCoupon: appliedCoupon || null,
          totalAmount: Number(total),
          status: 'PENDING',
          paymentProofUrl,
          transactionRef: transactionRef ? transactionRef.trim() : null,
        },
      });

      // Mirror order + transaction ref + payment proof to persistent backup data pool
      await recordMerchBackupSnapshot(
        {
          id: newOrder.id,
          orderNumber: newOrder.orderNumber,
          userId: newOrder.userId,
          customerName: newOrder.customerName,
          customerRoll: newOrder.customerRoll,
          customerPhone: newOrder.customerPhone,
          customerEmail: newOrder.customerEmail,
          pickupDay: newOrder.pickupDay,
          items: newOrder.items,
          subtotal: Number(newOrder.subtotal),
          comboDiscount: Number(newOrder.comboDiscount),
          couponDiscount: Number(newOrder.couponDiscount),
          appliedCoupon: newOrder.appliedCoupon,
          totalAmount: Number(newOrder.totalAmount),
          status: newOrder.status,
          paymentProofUrl: newOrder.paymentProofUrl,
          transactionRef: newOrder.transactionRef,
          createdAt: newOrder.createdAt,
        },
        'CREATED'
      );
    } catch (dbErr: any) {
      console.warn('Primary MerchOrder DB write failed, writing to backup data pool:', dbErr?.message);
      const fallbackRecord = {
        id: `backup-${Date.now()}`,
        orderNumber,
        userId: sessionUser ? sessionUser.id : null,
        customerName: name.trim(),
        customerRoll: roll.trim(),
        customerPhone: phone.trim(),
        customerEmail: email.trim().toLowerCase(),
        pickupDay: pickupDay || 'Pickup at ICT or Porter by yourself',
        items,
        subtotal: Number(subtotal),
        comboDiscount: Number(comboDiscount),
        couponDiscount: Number(couponDiscount),
        appliedCoupon: appliedCoupon || null,
        totalAmount: Number(total),
        status: 'PENDING',
        paymentProofUrl,
        transactionRef: transactionRef ? transactionRef.trim() : null,
        createdAt: new Date().toISOString(),
      };
      const backupRes = await recordMerchBackupSnapshot(fallbackRecord, 'CREATED');
      if (!backupRes.auditSaved && !backupRes.contentSaved) {
        return NextResponse.json(
          { error: 'Unable to save order to database or backup pool. Please retry in a moment.' },
          { status: 503 }
        );
      }
      newOrder = fallbackRecord;
    }

    return NextResponse.json({
      success: true,
      order: newOrder,
      orderNumber,
      paymentProofUrl,
    });
  } catch (err: any) {
    console.error('Error creating merch order:', err);
    return NextResponse.json(
      { error: err?.message || 'Failed to place pre-order. Please try again.' },
      { status: 500 }
    );
  }
}

