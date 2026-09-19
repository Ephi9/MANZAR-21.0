import 'server-only';
import { prisma } from '@/lib/db';
import { randomBytes } from 'crypto';

interface CreateIndividualRegistrationParams {
  userId: string;
  eventId: string;
  idempotencyKey?: string;
}

export async function createIndividualRegistration({ userId, eventId, idempotencyKey }: CreateIndividualRegistrationParams) {
  if (idempotencyKey) {
    const existing = await prisma.registration.findFirst({
      where: { idempotencyKey, userId }
    });
    if (existing) return existing;
  }

  return prisma.$transaction(async (tx) => {
    const event = await tx.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      throw new Error('Event not found');
    }

    if (event.status !== 'PUBLISHED') {
      throw new Error('Registration is not open for this event');
    }

    if (event.registrationDeadline && new Date() > event.registrationDeadline) {
      throw new Error('Registration deadline has passed');
    }

    if (event.capacity && event.soldCount >= event.capacity) {
      throw new Error('Event is sold out');
    }

    const activeRegistration = await tx.registration.findFirst({
      where: {
        userId,
        eventId,
        status: { in: ['PENDING', 'CONFIRMED'] },
      },
    });

    if (activeRegistration) {
      throw new Error('You already have an active registration for this event');
    }

    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 15);

    const registration = await tx.registration.create({
      data: {
        userId,
        eventId,
        status: 'PENDING',
        expiresAt,
        idempotencyKey,
      },
    });

    return registration;
  });
}

interface CreateTeamRegistrationParams {
  leaderId: string;
  eventId: string;
  teamName: string;
  memberEmails: string[];
  idempotencyKey?: string;
}

export async function createTeamRegistration({ leaderId, eventId, teamName, memberEmails, idempotencyKey }: CreateTeamRegistrationParams) {
  return prisma.$transaction(async (tx) => {
    const event = await tx.event.findUnique({
      where: { id: eventId },
    });

    if (!event) throw new Error('Event not found');
    if (event.status !== 'PUBLISHED') throw new Error('Registration is not open');
    if (event.registrationDeadline && new Date() > event.registrationDeadline) throw new Error('Registration deadline has passed');
    if (event.capacity && event.soldCount >= event.capacity) throw new Error('Event is sold out');

    const totalMembers = memberEmails.length + 1; // leader + members
    if (event.minTeamSize && totalMembers < event.minTeamSize) throw new Error(`Team must have at least ${event.minTeamSize} members`);
    if (event.maxTeamSize && totalMembers > event.maxTeamSize) throw new Error(`Team can have at most ${event.maxTeamSize} members`);

    const teamCode = randomBytes(4).toString('hex').toUpperCase();

    const team = await tx.team.create({
      data: {
        name: teamName,
        eventId,
        leaderId,
        code: teamCode,
        members: {
          create: [
            { userId: leaderId, role: 'LEADER' },
          ]
        }
      }
    });
    
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 15);

    const registration = await tx.registration.create({
      data: {
        userId: leaderId,
        eventId,
        teamId: team.id,
        status: 'PENDING',
        expiresAt,
        idempotencyKey,
      },
    });

    return { registration, teamCode };
  });
}

export async function getUserRegistrations(userId: string) {
  return prisma.registration.findMany({
    where: { userId },
    include: {
      event: true,
      team: true,
      payments: true,
      tickets: true,
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getRegistrationById(id: string, userId: string) {
  return prisma.registration.findFirst({
    where: { id, userId },
    include: { event: true, team: true, payments: true, tickets: true },
  });
}

export async function cancelRegistration(id: string, userId: string) {
  const registration = await getRegistrationById(id, userId);
  if (!registration || registration.status !== 'PENDING') {
    throw new Error('Registration not found or cannot be cancelled');
  }

  return prisma.registration.update({
    where: { id },
    data: { status: 'CANCELLED', expiresAt: null },
  });
}
