"use server"
import { actionClient } from "@/lib/safe-action";
import { z } from "zod";
import * as adminService from "./service";

export const createEventAction = actionClient
  .schema(z.any())
  .action(async ({ parsedInput }) => {
    return adminService.createEventAdmin(parsedInput);
  });

export const updateEventAction = actionClient
  .schema(z.any())
  .action(async ({ parsedInput }) => {
    return adminService.updateEventAdmin(parsedInput.id, parsedInput.data);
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
