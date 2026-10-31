'use server';

import { actionClient } from '@/lib/safe-action';
import { loginSchema, registerSchema } from './schemas';
import { prisma } from '@/lib/db';
import bcryptjs from 'bcryptjs';
import { createSession, deleteSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { ensureFestivalRegistration } from '@/features/registration/service';
import { z } from 'zod';

export const preRegisterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
  category: z.enum(['alumni', 'other_college']).default('other_college'),
});

/**
 * Unified Pre-Registration & Login Action
 * Authenticates existing delegates/admins, or creates a new delegate account
 * using the login credentials along with the single Attendee Category field (Alumni or Other Student).
 */
export const preRegisterAction = actionClient
  .schema(preRegisterSchema)
  .action(async ({ parsedInput: data }) => {
    const email = data.email.trim().toLowerCase();

    let user;
    try {
      user = await prisma.user.findFirst({
        where: {
          OR: [
            { email: { equals: email, mode: 'insensitive' } },
            { username: { equals: email, mode: 'insensitive' } },
          ],
        },
      });
    } catch (dbErr: any) {
      console.error('Database query error:', dbErr);
      throw new Error('Database connection error. Please try again.');
    }

    if (user && user.passwordHash) {
      // Existing user -> check password
      const isPasswordValid = await bcryptjs.compare(data.password, user.passwordHash);
      if (!isPasswordValid) {
        throw new Error('Invalid password for existing account.');
      }

      await ensureFestivalRegistration(user.id, data.category).catch(console.error);

      const redirectPath = user.role === 'ADMIN' ? '/admin' : '/dashboard';
      await createSession(user.id, user.role as any);
      revalidatePath('/');
      revalidatePath('/admin/registrations');
      return { success: true, redirectPath };
    }

    // New delegate -> create account with login credentials + category
    if (data.password.length < 6) {
      throw new Error('Password must be at least 6 characters for new registration.');
    }

    const hashedPassword = await bcryptjs.hash(data.password, 10);
    const rawUsername = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ').trim();
    const displayName = rawUsername
      ? rawUsername.charAt(0).toUpperCase() + rawUsername.slice(1)
      : 'Festival Delegate';

    const collegeLabel =
      data.category === 'alumni'
        ? 'ICT Mumbai Alumni'
        : 'Visiting College Student';

    user = await prisma.user.create({
      data: {
        name: displayName,
        email,
        passwordHash: hashedPassword,
        college: collegeLabel,
        role: 'STUDENT',
      },
    });

    await ensureFestivalRegistration(user.id, data.category).catch(console.error);

    await createSession(user.id, user.role as any);
    revalidatePath('/');
    revalidatePath('/admin/registrations');
    return { success: true, redirectPath: '/dashboard' };
  });

export const registerAction = actionClient
  .schema(registerSchema)
  .action(async ({ parsedInput: data }) => {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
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
        college: data.college || 'Institute of Chemical Technology, Mumbai',
        role: 'STUDENT',
      },
    });

    await ensureFestivalRegistration(user.id).catch(console.error);
    await createSession(user.id, user.role);
    revalidatePath('/');
    revalidatePath('/admin/registrations');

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
    } catch (dbErr: any) {
      console.error('Database authentication error:', dbErr);
      if (dbErr?.message?.includes('does not exist') || dbErr?.code === 'P2021') {
        throw new Error('Database tables not created yet. Please run: npx prisma db push');
      }
      throw new Error('Database connection error. Please verify Neon connection string in Vercel.');
    }

    if (!user || !user.passwordHash) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await bcryptjs.compare(data.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    if (user.role === 'STUDENT') {
      await ensureFestivalRegistration(user.id).catch(console.error);
    }

    const redirectPath = user.role === 'ADMIN' ? '/admin' : '/dashboard';

    await createSession(user.id, user.role as any);
    revalidatePath('/');
    revalidatePath('/admin/registrations');

    return { success: true, redirectPath };
  });

export const logoutAction = actionClient
  .action(async () => {
    await deleteSession();
    revalidatePath('/', 'layout');
    return { success: true };
  });
