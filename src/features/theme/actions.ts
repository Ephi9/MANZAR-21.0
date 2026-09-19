"use server"
import { actionClient } from "@/lib/safe-action";
import { z } from "zod";

export const saveThemeAction = actionClient
  .schema(z.any())
  .action(async ({ parsedInput }) => {
    return { success: true };
  });
