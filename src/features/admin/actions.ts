"use server"
import { actionClient } from "@/lib/safe-action";
import { z } from "zod";
import * as adminService from "./service";

import { revalidatePath } from "next/cache";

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
  .schema(z.object({ userId: z.string(), role: z.enum(["STUDENT", "COORDINATOR", "ADMIN"]) }))
  .action(async ({ parsedInput }) => {
    return { success: true };
  });

export const checkInTicketAction = actionClient
  .schema(z.object({ ticketId: z.string() }))
  .action(async ({ parsedInput }) => {
    return { success: true };
  });
