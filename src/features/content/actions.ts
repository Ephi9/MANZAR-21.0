"use server"
import { actionClient } from "@/lib/safe-action";
import { z } from "zod";
import { updateSiteContent } from "./service";

export const saveContentAction = actionClient
  .schema(z.any())
  .action(async ({ parsedInput }) => {
    return updateSiteContent(parsedInput);
  });
