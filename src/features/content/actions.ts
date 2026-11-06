"use server"
import { adminActionClient } from "@/lib/safe-action";
import { z } from "zod";
import { updateSiteContent } from "./service";

export const saveContentAction = adminActionClient
  .schema(z.any())
  .action(async ({ parsedInput }) => {
    return updateSiteContent(parsedInput);
  });
