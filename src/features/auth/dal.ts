import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { decrypt } from '@/lib/session';
import { prisma } from '@/lib/db';
import { SESSION_COOKIE_NAME } from '@/lib/constants';

type UserRole = 'STUDENT' | 'COORDINATOR' | 'ADMIN';

export const verifySession = cache(async () => {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  
  if (!session) {
    return { isAuth: false };
  }
  
  const payload = await decrypt(session);
  
  if (!payload?.userId) {
    return { isAuth: false };
  }
  
  return {
    isAuth: true,
    userId: payload.userId,
    role: payload.role as UserRole
  };
});

export const getCurrentUser = cache(async () => {
  const session = await verifySession();
  
  if (!session.isAuth || !session.userId) {
    redirect('/login');
  }
  
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      college: true,
      role: true
    }
  });
  
  if (!user) {
    redirect('/login');
  }
  
  return user;
});

export const requireRole = cache(async (allowedRoles: UserRole[]) => {
  const session = await verifySession();
  
  if (!session.isAuth || !session.userId) {
    redirect('/login');
  }
  
  if (!allowedRoles.includes(session.role)) {
    redirect('/dashboard');
  }
  
  return session;
});
