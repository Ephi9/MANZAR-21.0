'use server';

import { authActionClient } from '@/lib/safe-action';
import { individualRegistrationSchema, teamRegistrationSchema } from './schemas';
import { createIndividualRegistration, createTeamRegistration, cancelRegistration } from './service';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

export const registerIndividualAction = authActionClient
  .schema(individualRegistrationSchema)
  .action(async ({ parsedInput: { eventId, idempotencyKey }, ctx: { session } }) => {
    try {
      const registration = await createIndividualRegistration({
        userId: session.userId,
        eventId,
        idempotencyKey,
      });
      revalidatePath('/dashboard');
      revalidatePath(`/events/${eventId}`);
      return { success: true, registrationId: registration.id };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  });

export const registerTeamAction = authActionClient
  .schema(teamRegistrationSchema)
  .action(async ({ parsedInput: { eventId, teamName, memberEmails, idempotencyKey }, ctx: { session } }) => {
    try {
      const { registration, teamCode } = await createTeamRegistration({
        leaderId: session.userId,
        eventId,
        teamName,
        memberEmails,
        idempotencyKey,
      });
      revalidatePath('/dashboard');
      revalidatePath(`/events/${eventId}`);
      return { success: true, registrationId: registration.id, teamCode };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  });

const cancelSchema = z.object({ registrationId: z.string().uuid() });

export const cancelRegistrationAction = authActionClient
  .schema(cancelSchema)
  .action(async ({ parsedInput: { registrationId }, ctx: { session } }) => {
    try {
      await cancelRegistration(registrationId, session.userId);
      revalidatePath('/dashboard');
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  });
