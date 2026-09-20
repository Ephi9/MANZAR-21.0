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
    const identifier = data.identifier.trim();

    let user;
    try {
      user = await prisma.user.findFirst({
        where: {
          OR: [
            { email: { equals: identifier, mode: 'insensitive' } },
            { username: { equals: identifier, mode: 'insensitive' } },
            ...(identifier.toLowerCase() === 'admin' ? [{ email: 'admin@manzar.ictmumbai.edu.in' }] : []),
          ],
        },
      });

      // Auto-bootstrap default admin if database is unseeded
      if (!user && (identifier.toLowerCase() === 'admin' || identifier.toLowerCase() === 'admin@manzar.ictmumbai.edu.in')) {
        if (data.password === 'Manzar@2026') {
          const passwordHash = await bcryptjs.hash('Manzar@2026', 10);
          user = await prisma.user.upsert({
            where: { email: 'admin@manzar.ictmumbai.edu.in' },
            update: {
              username: 'admin',
              role: 'ADMIN',
              passwordHash,
            },
            create: {
              name: 'Admin Coordinator',
              username: 'admin',
              email: 'admin@manzar.ictmumbai.edu.in',
              phone: '9876543210',
              college: 'Institute of Chemical Technology, Mumbai',
              role: 'ADMIN',
              passwordHash,
            },
          });
        }
      }
    } catch (dbErr: any) {
      console.error('Database authentication error:', dbErr);
      if (dbErr?.message?.includes('does not exist') || dbErr?.code === 'P2021') {
        throw new Error('Database tables not created yet. Please run: npx prisma db push');
      }
      throw new Error('Database connection error. Please verify Neon connection string in Vercel.');
    }

    if (!user || !user.passwordHash) {
      throw new Error('Invalid admin username or password');
    }

    const isPasswordValid = await bcryptjs.compare(data.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new Error('Invalid admin username or password');
    }

    if (user.role !== 'ADMIN') {
      throw new Error('Access denied. Administrator privileges required.');
    }

    await createSession(user.id, user.role as any);
    revalidatePath('/');

    return { success: true, redirectPath: '/admin' };
  });

export const logoutAction = actionClient
  .action(async () => {
    await deleteSession();
    redirect('/');
  });
