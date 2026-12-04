import { NextResponse } from 'next/server';
import { verifySession } from '@/features/auth/dal';
import { getRegistrationCartState } from '@/features/registration/cart-state';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await verifySession();
  return NextResponse.json(await getRegistrationCartState(session.isAuth ? session.userId : undefined));
}
