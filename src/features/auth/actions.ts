'use server';

import { actionClient } from '@/lib/safe-action';
import { loginSchema, registerSchema } from './schemas';
import { prisma } from '@/lib/db';
import bcryptjs from 'bcryptjs';
import { createSession, deleteSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export const registerAction = actionClient
  .schema(registerSchema)
  .action(async ({ parsedInput: data }) => {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email }
    });

    if (existingUser) {
      throw new Error('Email is already registered');
    }

    const hashedPassword = await bcryptjs.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        passwordHash: hashedPassword,
        college: data.college,
        role: 'STUDENT',
      }
    });

    await createSession(user.id, user.role);
    revalidatePath('/');
    
    return { success: true };
  });

export const loginAction = actionClient
  .schema(loginSchema)
  .action(async ({ parsedInput: data }) => {
    const user = await prisma.user.findUnique({
      where: { email: data.email }
    });

    if (!user || !user.passwordHash) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await bcryptjs.compare(data.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    await createSession(user.id, user.role as any);
    revalidatePath('/');

    let redirectPath = '/dashboard';
    if (user.role === 'ADMIN') redirectPath = '/admin';
    else if (user.role === 'COORDINATOR') redirectPath = '/staff';

    return { success: true, redirectPath };
  });

export const logoutAction = actionClient
  .action(async () => {
    await deleteSession();
    redirect('/');
  });
