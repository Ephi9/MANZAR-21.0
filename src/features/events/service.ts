import { prisma } from '@/lib/db';
import { EventStatus, RegistrationStatus } from '@prisma/client';

export function isRegistrationOpen(event: {
  status: EventStatus;
  registrationDeadline?: Date | null;
  capacity: number;
  soldCount: number;
  isCurrentTenure?: boolean;
}) {
  if (event.isCurrentTenure === false) return false;
  if (event.status !== EventStatus.PUBLISHED) return false;
  if (event.registrationDeadline && new Date() > new Date(event.registrationDeadline)) return false;
  if (event.soldCount >= event.capacity) return false;
  return true;
}

export function getRemainingCapacity(event: { capacity: number; soldCount: number }) {
  return Math.max(0, event.capacity - event.soldCount);
}

export async function canUserRegister(userId: string, eventId: string) {
  const existing = await prisma.registration.findFirst({
    where: {
      userId,
      eventId,
      status: { in: [RegistrationStatus.PENDING, RegistrationStatus.CONFIRMED] },
      deletedAt: null,
    },
  });

  return !existing;
}
