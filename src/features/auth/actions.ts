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
import { headers } from 'next/headers';
import { authRateLimiter } from '@/lib/rate-limit';

const preRegisterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
  category: z.enum(['ict_student', 'alumni', 'other_college']).default('other_college'),
  instituteName: z.string().optional(),
  redirectUrl: z.string().optional(),
});

/**
 * Unified Pre-Registration & Login Action
 * Authenticates existing delegates/admins, or creates a new delegate account
 * using the login credentials along with Attendee Category (Alumni or Other Student)
 * and Institute Name (when Other Student is chosen).
 */
export const preRegisterAction = actionClient
  .schema(preRegisterSchema)
  .action(async ({ parsedInput: data }) => {
    const headerStore = await headers();
    const clientIp = headerStore.get('x-forwarded-for')?.split(',')[0].trim() || headerStore.get('x-real-ip') || '127.0.0.1';
    try {
      await authRateLimiter.check(15, `auth_${clientIp}`);
    } catch {
      throw new Error('Too many attempts. Please wait a moment before trying again.');
    }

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
      if (user.role === 'ADMIN') {
        throw new Error('Admin sign-in is disabled on the delegate portal. Access the Admin Console directly at /admin.');
      }
      // Existing user -> check password
      const isPasswordValid = await bcryptjs.compare(data.password, user.passwordHash);
      if (!isPasswordValid) {
        throw new Error('Invalid password for existing account.');
      }

      const cleanInstitute = data.instituteName?.trim();
      if (data.category || cleanInstitute) {
        await prisma.user.update({
          where: { id: user.id },
          data: {
            ...(data.category ? { attendeeType: data.category } : {}),
            ...(data.category === 'ict_student' ? { college: 'Institute of Chemical Technology, Mumbai', instituteName: 'Institute of Chemical Technology, Mumbai' } : {}),
            ...(data.category === 'other_college' && cleanInstitute ? { instituteName: cleanInstitute, college: cleanInstitute } : {}),
            ...(data.category === 'alumni' ? { college: 'ICT Mumbai Alumni' } : {}),
          },
        }).catch(() => null);
      }

      await ensureFestivalRegistration(user.id, data.category).catch(console.error);

      const redirectPath = data.redirectUrl?.startsWith('/cart?event=') ? data.redirectUrl : '/dashboard';
      await createSession(user.id, user.role as any);
      revalidatePath('/');
      revalidatePath('/admin/registrations');
      return { success: true, redirectPath };
    }

    // New delegate -> create account with login credentials + category + instituteName
    if (data.password.length < 6) {
      throw new Error('Password must be at least 6 characters for new registration.');
    }

    const cleanInstitute = data.instituteName?.trim() || null;
    if (data.category === 'other_college' && !cleanInstitute) {
      throw new Error('Please enter your Institute Name.');
    }

    const hashedPassword = await bcryptjs.hash(data.password, 10);
    const rawUsername = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ').trim();
    const displayName = rawUsername
      ? rawUsername.charAt(0).toUpperCase() + rawUsername.slice(1)
      : 'Festival Delegate';

    const collegeLabel =
      data.category === 'ict_student'
        ? 'Institute of Chemical Technology, Mumbai'
        : data.category === 'alumni'
        ? 'ICT Mumbai Alumni'
        : (cleanInstitute || 'Visiting College Student');

    user = await prisma.user.create({
      data: {
        name: displayName,
        email,
        passwordHash: hashedPassword,
        college: collegeLabel,
        instituteName: data.category === 'ict_student' ? 'Institute of Chemical Technology, Mumbai' : (data.category === 'other_college' ? cleanInstitute : null),
        attendeeType: data.category,
        role: 'STUDENT',
      },
    });

    await ensureFestivalRegistration(user.id, data.category).catch(console.error);

    await createSession(user.id, user.role as any);
    revalidatePath('/');
    revalidatePath('/admin/registrations');
    return { success: true, redirectPath: data.redirectUrl?.startsWith('/cart?event=') ? data.redirectUrl : '/dashboard' };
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
        college: data.college || data.instituteName || 'Institute of Chemical Technology, Mumbai',
        instituteName: data.instituteName || null,
        attendeeType: data.attendeeType || null,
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
    const headerStore = await headers();
    const clientIp = headerStore.get('x-forwarded-for')?.split(',')[0].trim() || headerStore.get('x-real-ip') || '127.0.0.1';
    try {
      await authRateLimiter.check(15, `auth_${clientIp}`);
    } catch {
      throw new Error('Too many attempts. Please wait a moment before trying again.');
    }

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

    if (user.role === 'ADMIN') {
      throw new Error('Admin sign-in is disabled on the delegate portal. Access the Admin Console directly at /admin.');
    }

    const isPasswordValid = await bcryptjs.compare(data.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    if (data.volunteer && user.role !== 'COORDINATOR') throw new Error('An assigned volunteer account is required.');

    if (user.role === 'STUDENT') {
      await ensureFestivalRegistration(user.id).catch(console.error);
    }

    const redirectPath = user.role === 'COORDINATOR' ? '/volunteer' : (data.redirectUrl?.startsWith('/cart?event=') ? data.redirectUrl : '/dashboard');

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
