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

  await prisma.ticket.updateMany({
    where: { registrationId: id },
    data: { status: 'REVOKED' },
  }).catch(() => null);

  return prisma.registration.update({
    where: { id },
    data: { status: 'CANCELLED', expiresAt: null },
  });
}

/**
 * Ensures a delegate has an active official MANZAR 21.0 registration and ticket pass.
 * Idempotent & race-condition safe: returns existing registration if already registered.
 */
export async function ensureFestivalRegistration(userId: string, attendeeType?: string) {
  if (attendeeType) {
    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { college: true, instituteName: true, role: true },
    });
    if (existingUser?.role !== 'ADMIN') {
      const isGeneric = !existingUser?.college || existingUser.college === 'Visiting College Student' || existingUser.college === 'Institute of Chemical Technology, Mumbai';
      const newCollege = attendeeType === 'alumni'
        ? 'ICT Mumbai Alumni'
        : (existingUser?.instituteName || (isGeneric ? 'Visiting College Student' : existingUser?.college));
      await prisma.user.update({
        where: { id: userId },
        data: {
          attendeeType,
          college: newCollege,
        },
      }).catch(() => null);
    }
  }

  let event = await prisma.event.findFirst({
    where: {
      OR: [
        { title: { contains: 'Manzar Night', mode: 'insensitive' } },
        { slug: 'manzar-main-event' },
        { isCurrentTenure: true },
      ],
    },
    orderBy: {
      startDate: 'desc',
    },
  });

  if (!event) {
    event = await prisma.event.findFirst();
  }

  if (!event) {
    event = await prisma.event.create({
      data: {
        title: 'Manzar Night',
        slug: 'manzar-main-event',
        description: 'Official MANZAR 21.0 Concert Pass & Festival Entry',
        status: 'PUBLISHED',
        venue: 'Dublin Square, Phoenix Marketcity Kurla',
        startDate: new Date('2027-01-23T18:00:00.000Z'),
        endDate: new Date('2027-01-25T23:00:00.000Z'),
        coverImage: '/images/ict-mumbai-concert.jpg',
        capacity: 5000,
        registrationFee: 0,
        isCurrentTenure: true,
      },
    });
  }

  let registration = await prisma.registration.findFirst({
    where: {
      userId,
      eventId: event.id,
    },
    include: {
      tickets: true,
      event: true,
      user: true,
    },
  });

  if (!registration) {
    try {
      registration = await prisma.registration.create({
        data: {
          userId,
          eventId: event.id,
          status: 'CONFIRMED',
        },
        include: {
          tickets: true,
          event: true,
          user: true,
        },
      });

      await prisma.event.update({
        where: { id: event.id },
        data: { soldCount: { increment: 1 } },
      }).catch(() => null);
    } catch (e: any) {
      if (e?.code === 'P2002') {
        // Race condition: another concurrent process created it
        registration = await prisma.registration.findFirst({
          where: {
            userId,
            eventId: event.id,
          },
          include: {
            tickets: true,
            event: true,
            user: true,
          },
        });
      } else {
        throw e;
      }
    }
  }

  if (!registration) {
    throw new Error('Failed to create or retrieve festival registration.');
  }

  let ticket = registration.tickets?.[0];
  if (!ticket) {
    const ticketCode = `MNZ21-${randomBytes(3).toString('hex').toUpperCase()}`;
    const qrToken = randomBytes(24).toString('hex');
    try {
      ticket = await prisma.ticket.create({
        data: {
          registrationId: registration.id,
          ticketCode,
          qrToken,
          status: 'VALID',
        },
      });
      registration.tickets = [ticket];
    } catch (ticketErr: any) {
      if (ticketErr?.code === 'P2002') {
        const existingTicket = await prisma.ticket.findFirst({
          where: { registrationId: registration.id },
        });
        if (existingTicket) {
          ticket = existingTicket;
          registration.tickets = [ticket];
        }
      } else {
        throw ticketErr;
      }
    }
  } else if (ticket.status === 'REVOKED' && registration.status === 'CONFIRMED') {
    // Reinstate revoked ticket if registration is active
    ticket = await prisma.ticket.update({
      where: { id: ticket.id },
      data: { status: 'VALID' },
    });
    registration.tickets = [ticket];
  }

  return { registration, ticket, event };
}

interface CreateRegistrationAdminParams {
  name: string;
  email: string;
  phone?: string;
  college?: string;
  eventId?: string;
  status?: 'CONFIRMED' | 'PENDING' | 'CANCELLED';
}

/**
 * Administrative action to manually create a registration and ticket pass.
 */
export async function createRegistrationAdmin(params: CreateRegistrationAdminParams) {
  const email = params.email.trim().toLowerCase();
  const name = params.name.trim();

  // 1. Find or create user
  let user = await prisma.user.findFirst({
    where: { email: { equals: email, mode: 'insensitive' } },
  });

  if (!user) {
    const dummyPasswordHash = `admin_created_${randomBytes(16).toString('hex')}`;
    user = await prisma.user.create({
      data: {
        email,
        name,
        phone: params.phone?.trim() || null,
        college: params.college?.trim() || 'Visiting College Student',
        passwordHash: dummyPasswordHash,
        role: 'STUDENT',
      },
    });
  } else {
    // Update contact details if provided
    user = await prisma.user.update({
      where: { id: user.id },
      data: {
        name: name || user.name,
        phone: params.phone?.trim() || user.phone,
        college: params.college?.trim() || user.college,
      },
    });
  }

  // 2. Find event
  let event;
  if (params.eventId) {
    event = await prisma.event.findUnique({ where: { id: params.eventId } });
  }
  if (!event) {
    event = await prisma.event.findFirst({
      where: { OR: [{ slug: 'manzar-main-event' }, { isCurrentTenure: true }] },
    });
  }
  if (!event) {
    event = await prisma.event.findFirst();
  }

  if (!event) {
    throw new Error('No festival event found in database to associate registration with.');
  }

  // 3. Find or create registration
  let registration = await prisma.registration.findFirst({
    where: {
      userId: user.id,
      eventId: event.id,
    },
    include: { tickets: true },
  });

  const desiredStatus = params.status || 'CONFIRMED';

  if (!registration) {
    try {
      registration = await prisma.registration.create({
        data: {
          userId: user.id,
          eventId: event.id,
          status: desiredStatus,
        },
        include: { tickets: true },
      });

      await prisma.event.update({
        where: { id: event.id },
        data: { soldCount: { increment: 1 } },
      }).catch(() => null);
    } catch (e: any) {
      if (e?.code === 'P2002') {
        registration = await prisma.registration.findFirst({
          where: { userId: user.id, eventId: event.id },
          include: { tickets: true },
        });
      } else {
        throw e;
      }
    }
  }

  if (!registration) {
    throw new Error('Failed to create or retrieve registration record.');
  }

  if (registration.status !== desiredStatus) {
    registration = await prisma.registration.update({
      where: { id: registration.id },
      data: { status: desiredStatus },
      include: { tickets: true },
    });
  }

  // 4. Ensure ticket exists and status matches registration
  let ticket = registration.tickets?.[0];
  const ticketTargetStatus = desiredStatus === 'CANCELLED' ? 'REVOKED' : 'VALID';

  if (!ticket) {
    const ticketCode = `MNZ21-${randomBytes(3).toString('hex').toUpperCase()}`;
    const qrToken = randomBytes(24).toString('hex');
    ticket = await prisma.ticket.create({
      data: {
        registrationId: registration.id,
        ticketCode,
        qrToken,
        status: ticketTargetStatus,
      },
    });
  } else if (ticket.status !== ticketTargetStatus) {
    ticket = await prisma.ticket.update({
      where: { id: ticket.id },
      data: { status: ticketTargetStatus },
    });
  }

  return {
    id: registration.id,
    status: registration.status,
    createdAt: registration.createdAt,
    ticket: {
      code: ticket.ticketCode,
      status: ticket.status,
    },
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || 'N/A',
      college: user.college || 'N/A',
    },
    event: {
      id: event.id,
      title: event.title,
    },
  };
}

/**
 * Administrative action to permanently delete or purge a registration safely inside a transaction.
 */
export async function deleteRegistrationAdmin(id: string) {
  return await prisma.$transaction(async (tx) => {
    // 1. Delete associated tickets
    await tx.ticket.deleteMany({
      where: { registrationId: id },
    });

    // 2. Delete associated payments
    await tx.payment.deleteMany({
      where: { registrationId: id },
    });

    // 3. Delete registration
    return await tx.registration.delete({
      where: { id },
    });
  });
}


