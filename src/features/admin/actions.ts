"use server"
import { actionClient, adminActionClient } from "@/lib/safe-action";
import { z } from "zod";
import * as adminService from "./service";
import { revalidatePath } from "next/cache";
import { UserRole } from "@prisma/client";

export const createEventAction = adminActionClient
  .schema(z.any())
  .action(async ({ parsedInput }) => {
    const event = await adminService.createEventAdmin(parsedInput);
    revalidatePath('/admin/events');
    revalidatePath('/events');
    revalidatePath('/');
    return { success: true, event };
  });

export const updateEventAction = adminActionClient
  .schema(z.any())
  .action(async ({ parsedInput }) => {
    const event = await adminService.updateEventAdmin(parsedInput.id, parsedInput.data);
    revalidatePath('/admin/events');
    revalidatePath(`/admin/events/${parsedInput.id}/edit`);
    revalidatePath('/events');
    revalidatePath(`/events/${event.slug}`);
    revalidatePath('/');
    return { success: true, event };
  });

export const deleteEventAction = adminActionClient
  .schema(z.object({ id: z.string() }))
  .action(async ({ parsedInput }) => {
    await adminService.deleteEventAdmin(parsedInput.id);
    revalidatePath('/admin/events');
    revalidatePath('/events');
    revalidatePath('/');
    return { success: true };
  });
  
export const updateMerchOrderStatusAction = adminActionClient
  .schema(z.object({
    id: z.string(),
    status: z.enum(['PENDING', 'VERIFIED', 'COLLECTED', 'CANCELLED']),
  }))
  .action(async ({ parsedInput }) => {
    const updated = await adminService.updateMerchOrderStatusAdmin(parsedInput.id, parsedInput.status);
    const { recordMerchBackupSnapshot } = await import('@/lib/merch-backup-pool');
    await recordMerchBackupSnapshot(
      {
        id: updated.id,
        orderNumber: updated.orderNumber,
        userId: updated.userId,
        customerName: updated.customerName,
        customerRoll: updated.customerRoll,
        customerPhone: updated.customerPhone,
        customerEmail: updated.customerEmail,
        pickupDay: updated.pickupDay,
        items: updated.items,
        subtotal: Number(updated.subtotal),
        comboDiscount: Number(updated.comboDiscount),
        couponDiscount: Number(updated.couponDiscount),
        appliedCoupon: updated.appliedCoupon,
        totalAmount: Number(updated.totalAmount),
        status: updated.status,
        paymentProofUrl: updated.paymentProofUrl,
        transactionRef: updated.transactionRef,
        createdAt: updated.createdAt,
      },
      'STATUS_UPDATED'
    );
    revalidatePath('/admin/merch');
    revalidatePath('/admin/payments');
    revalidatePath('/dashboard');
    return { success: true, order: updated };
  });

export const updateUserRoleAction = adminActionClient
  .schema(z.object({ userId: z.string(), role: z.nativeEnum(UserRole) }))
  .action(async ({ parsedInput }) => {
    const user = await adminService.updateUserRole(parsedInput.userId, parsedInput.role);
    revalidatePath('/admin/users');
    return { success: true, user };
  });

export const exportCSVAction = adminActionClient
  .schema(z.object({ eventId: z.string().optional() }))
  .action(async ({ parsedInput }) => {
    const csv = await adminService.exportRegistrationsCSV(parsedInput.eventId);
    return { success: true, csv };
  });

export const syncGoogleSheetsAction = adminActionClient
  .schema(z.object({}))
  .action(async () => {
    const { syncAllRegistrationsToGoogleSheets } = await import('@/lib/google-sheets');
    const res = await syncAllRegistrationsToGoogleSheets();
    return res;
  });

export const getGoogleSheetsInfoAction = adminActionClient
  .schema(z.object({}))
  .action(async () => {
    const { getGoogleSheetWebhookUrl, getGoogleAppsScriptTemplate } = await import('@/lib/google-sheets');
    const webhookUrl = await getGoogleSheetWebhookUrl();
    const scriptTemplate = getGoogleAppsScriptTemplate();
    return { webhookUrl, scriptTemplate };
  });

export const saveGoogleSheetWebhookAction = adminActionClient
  .schema(z.object({ webhookUrl: z.string() }))
  .action(async ({ parsedInput }) => {
    const { prisma } = await import('@/lib/db');
    await prisma.siteContent.upsert({
      where: { key: 'google_sheets_config' },
      create: { key: 'google_sheets_config', value: { webhookUrl: parsedInput.webhookUrl.trim() } },
      update: { value: { webhookUrl: parsedInput.webhookUrl.trim() } },
    });
    return { success: true };
  });

// ── Cloudflare Error Mode ──────────────────────────────────────────────────────

/** Toggle the fake Cloudflare error screen on/off for public visitors. */
export const setCloudflareErrorModeAction = adminActionClient
  .schema(z.object({ enabled: z.boolean() }))
  .action(async ({ parsedInput }) => {
    const { prisma } = await import('@/lib/db');
    const { cookies } = await import('next/headers');

    // Persist to DB as source of truth
    await prisma.siteContent.upsert({
      where:  { key: 'maintenance_cloudflare' },
      create: { key: 'maintenance_cloudflare', value: { enabled: parsedInput.enabled } },
      update: { value: { enabled: parsedInput.enabled } },
    });

    // Set/clear the edge-readable cookie so the middleware can act without a DB call
    const cookieStore = await cookies();
    if (parsedInput.enabled) {
      cookieStore.set('cf_error_mode', '1', {
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        // No maxAge = session cookie, so it survives until cleared or server restarts
      });
    } else {
      cookieStore.delete('cf_error_mode');
    }

    revalidatePath('/');
    revalidatePath('/admin');
    return { success: true, enabled: parsedInput.enabled };
  });


// -- Dedicated Strict Admin Authentication -------------------------------------
const adminLoginSchema = z.object({
  uid: z.string().min(1, 'UID is required'),
  pwd: z.string().min(1, 'PWD is required'),
});

export const adminLoginAction = actionClient
  .schema(adminLoginSchema)
  .action(async ({ parsedInput }) => {
    const { headers } = await import('next/headers');
    const { authRateLimiter } = await import('@/lib/rate-limit');
    const headerStore = await headers();
    const clientIp = headerStore.get('x-forwarded-for')?.split(',')[0].trim() || headerStore.get('x-real-ip') || '127.0.0.1';

    try {
      await authRateLimiter.check(5, `admin_auth_${clientIp}`);
    } catch {
      throw new Error('Too many login attempts. Please wait a minute before trying again.');
    }

    const { prisma } = await import('@/lib/db');
    const { createSession } = await import('@/lib/session');
    const bcryptjs = (await import('bcryptjs')).default;

    const uid = parsedInput.uid.trim();
    const pwd = parsedInput.pwd;

    const masterAdminEmail = (process.env.ADMIN_SEED_EMAIL || 'admin@manzar21').toLowerCase();
    const masterAdminPassword = process.env.ADMIN_SEED_PASSWORD || (process.env.NODE_ENV !== 'production' ? 'ICTmumbai_26' : undefined);

    const isMasterUid = uid.toLowerCase() === masterAdminEmail;
    const isMasterPwd = Boolean(masterAdminPassword && pwd === masterAdminPassword);

    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: { equals: uid, mode: 'insensitive' } },
          { username: { equals: uid, mode: 'insensitive' } },
          ...(isMasterUid ? [{ email: masterAdminEmail }, { username: masterAdminEmail }] : []),
        ],
      },
    });

    if (isMasterUid && isMasterPwd && masterAdminPassword) {
      const hashedPassword = await bcryptjs.hash(masterAdminPassword, 10);
      if (!user) {
        user = await prisma.user.create({
          data: {
            name: 'MANZAR Administrator',
            email: masterAdminEmail,
            username: masterAdminEmail,
            role: UserRole.ADMIN,
            passwordHash: hashedPassword,
            college: 'Institute of Chemical Technology, Mumbai',
          },
        });
      } else if (user.role !== UserRole.ADMIN || !user.passwordHash) {
        user = await prisma.user.update({
          where: { id: user.id },
          data: {
            role: UserRole.ADMIN,
            passwordHash: hashedPassword,
          },
        });
      }
    } else {
      if (!user || !user.passwordHash) {
        throw new Error('Invalid UID or PWD. Access denied.');
      }
      if (user.role !== UserRole.ADMIN) {
        throw new Error('Unauthorized. Access is restricted to system administrators.');
      }
      const isPasswordValid = await bcryptjs.compare(pwd, user.passwordHash);
      if (!isPasswordValid) {
        throw new Error('Invalid UID or PWD. Access denied.');
      }
    }

    await createSession(user.id, 'ADMIN');
    revalidatePath('/admin', 'layout');
    return { success: true, redirectPath: '/admin' };
  });
