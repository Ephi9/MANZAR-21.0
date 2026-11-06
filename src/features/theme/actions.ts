"use server"
import { adminActionClient } from "@/lib/safe-action";
import { z } from "zod";

export const saveThemeAction = adminActionClient
  .schema(z.any())
  .action(async ({ parsedInput }) => {
    return { success: true };
  });
