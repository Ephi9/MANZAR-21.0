"use server"
import { actionClient } from "@/lib/safe-action";
import { z } from "zod";
import * as adminService from "./service";
import { revalidatePath } from "next/cache";
import { UserRole } from "@prisma/client";

export const createEventAction = actionClient
  .schema(z.any())
  .action(async ({ parsedInput }) => {
    const event = await adminService.createEventAdmin(parsedInput);
    revalidatePath('/admin/events');
    revalidatePath('/events');
    revalidatePath('/');
    return { success: true, event };
  });

export const updateEventAction = actionClient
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

export const deleteEventAction = actionClient
  .schema(z.object({ id: z.string() }))
  .action(async ({ parsedInput }) => {
    await adminService.deleteEventAdmin(parsedInput.id);
    revalidatePath('/admin/events');
    revalidatePath('/events');
    revalidatePath('/');
    return { success: true };
  });
  
export const updateUserRoleAction = actionClient
  .schema(z.object({ userId: z.string(), role: z.nativeEnum(UserRole) }))
  .action(async ({ parsedInput }) => {
    const user = await adminService.updateUserRole(parsedInput.userId, parsedInput.role);
    revalidatePath('/admin/users');
    return { success: true, user };
  });

export const exportCSVAction = actionClient
  .schema(z.object({ eventId: z.string().optional() }))
  .action(async ({ parsedInput }) => {
    const csv = await adminService.exportRegistrationsCSV(parsedInput.eventId);
    return { success: true, csv };
  });

export const syncGoogleSheetsAction = actionClient
  .schema(z.object({}))
  .action(async () => {
    const { syncAllRegistrationsToGoogleSheets } = await import('@/lib/google-sheets');
    const res = await syncAllRegistrationsToGoogleSheets();
    return res;
  });

export const getGoogleSheetsInfoAction = actionClient
  .schema(z.object({}))
  .action(async () => {
    const { getGoogleSheetWebhookUrl, getGoogleAppsScriptTemplate } = await import('@/lib/google-sheets');
    const webhookUrl = await getGoogleSheetWebhookUrl();
    const scriptTemplate = getGoogleAppsScriptTemplate();
    return { webhookUrl, scriptTemplate };
  });

export const saveGoogleSheetWebhookAction = actionClient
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
