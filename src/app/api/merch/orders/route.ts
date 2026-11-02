import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import path from 'path';
import fs from 'fs/promises';
import { decrypt } from '@/lib/session';
import { prisma } from '@/lib/db';
import { SESSION_COOKIE_NAME } from '@/lib/constants';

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

    // If not logged in but email query is supplied, lookup by email
    if (queryEmail) {
      const orders = await prisma.merchOrder.findMany({
        where: {
          customerEmail: { equals: queryEmail.trim(), mode: 'insensitive' },
        },
        orderBy: { createdAt: 'desc' },
      });

      return NextResponse.json({ orders, user: null });
    }

    return NextResponse.json({ orders: [], user: null });
  } catch (err: any) {
    console.error('Error fetching merch orders:', err);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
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
        bodyData = JSON.parse(rawPayload);
      }

      if (file && file.size > 0) {
        const buffer = Buffer.from(await file.arrayBuffer());
        const originalName = file.name || 'screenshot.png';
        const ext = path.extname(originalName) || '.png';
        const sanitizedExt = ext.replace(/[^a-zA-Z0-9.]/g, '') || '.png';
        const fileName = `receipt-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}${sanitizedExt}`;

        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'merch-receipts');
        await fs.mkdir(uploadDir, { recursive: true });
        const filePath = path.join(uploadDir, fileName);
        await fs.writeFile(filePath, buffer);

        paymentProofUrl = `/uploads/merch-receipts/${fileName}`;
      } else if (bodyData.paymentProofBase64) {
        paymentProofUrl = bodyData.paymentProofBase64;
      }
    } else {
      // JSON body
      bodyData = await request.json();
      if (bodyData.paymentProofBase64) {
        // If base64 dataUrl is provided, optionally save to disk or keep data URL
        const base64Match = bodyData.paymentProofBase64.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
        if (base64Match) {
          const ext = `.${base64Match[1]}`;
          const buffer = Buffer.from(base64Match[2], 'base64');
          const fileName = `receipt-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}${ext}`;
          const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'merch-receipts');
          await fs.mkdir(uploadDir, { recursive: true });
          await fs.writeFile(path.join(uploadDir, fileName), buffer);
          paymentProofUrl = `/uploads/merch-receipts/${fileName}`;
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
    } catch (dbErr: any) {
      console.warn('Database write failed, generating offline order record:', dbErr?.message);
      newOrder = {
        id: `offline-${Date.now()}`,
        orderNumber,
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

