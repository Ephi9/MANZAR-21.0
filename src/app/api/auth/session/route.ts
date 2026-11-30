import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { decrypt, deleteSession } from '@/lib/session';
import { prisma } from '@/lib/db';
import { SESSION_COOKIE_NAME } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;

    if (!sessionCookie) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    const payload = await decrypt(sessionCookie);

    if (!payload?.userId) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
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

    if (!user) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ user: null }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    await deleteSession();
    return NextResponse.json(
      { success: true },
      {
        headers: {
          'Clear-Site-Data': '"cookies", "storage", "cache"',
        },
      }
    );
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
