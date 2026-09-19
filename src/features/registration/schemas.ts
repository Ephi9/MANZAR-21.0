import { z } from 'zod';

export const individualRegistrationSchema = z.object({
  eventId: z.string().uuid('Invalid event ID'),
  idempotencyKey: z.string().optional(),
});

export const teamRegistrationSchema = z.object({
  eventId: z.string().uuid('Invalid event ID'),
  teamName: z.string().min(2, 'Team name must be at least 2 characters').max(60, 'Team name must be less than 60 characters'),
  memberEmails: z.array(z.string().email('Invalid email')).min(1, 'At least one member email is required').max(20, 'Maximum 20 members allowed'),
  idempotencyKey: z.string().optional(),
});

export const teamJoinSchema = z.object({
  teamCode: z.string().min(4, 'Team code must be at least 4 characters').max(10, 'Team code must be less than 10 characters'),
});

export type IndividualRegistrationInput = z.infer<typeof individualRegistrationSchema>;
export type TeamRegistrationInput = z.infer<typeof teamRegistrationSchema>;
export type TeamJoinInput = z.infer<typeof teamJoinSchema>;
