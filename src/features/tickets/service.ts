import 'server-only';
import { prisma } from '@/lib/db';
import { generateTicketQR } from '@/lib/qr';
import { TicketStatus } from '@prisma/client';

export async function getTicketForRegistration(registrationId: string, userId: string) {
  return prisma.ticket.findFirst({
    where: {
      registrationId,
      registration: { userId },
    },
    include: {
      registration: {
        include: {
          event: true,
          user: { select: { name: true, email: true, college: true } },
        },
      },
    },
  });
}

export async function generateTicketQRData(ticketId: string) {
  const ticket = await prisma.ticket.findUnique({
    where: { id: ticketId },
    include: {
      registration: {
        include: { event: { select: { title: true } } },
      },
    },
  });

  if (!ticket) throw new Error('Ticket not found');
  
  return generateTicketQR({
    ticketCode: ticket.ticketCode,
    qrToken: ticket.qrToken,
    eventTitle: ticket.registration.event.title,
  });
}

interface VerifyAndCheckInTicketParams {
  qrToken: string;
  staffUserId: string;
}

export async function verifyAndCheckInTicket({ qrToken, staffUserId }: VerifyAndCheckInTicketParams) {
  return prisma.$transaction(async (tx) => {
    const ticket = await tx.ticket.findUnique({
      where: { qrToken },
      include: {
        registration: {
          include: {
            event: true,
            user: { select: { name: true, email: true, college: true, phone: true } },
          },
        },
      },
    });

    if (!ticket) return { status: 'INVALID', message: 'Ticket not found', ticket: null };
    if (ticket.status === TicketStatus.REVOKED) return { status: 'INVALID', message: 'Ticket has been revoked', ticket: null };
    if (ticket.status === TicketStatus.CHECKED_IN) {
      return {
        status: 'ALREADY_CHECKED_IN',
        message: `Ticket already checked in at ${ticket.checkedInAt ? new Date(ticket.checkedInAt).toLocaleTimeString() : ''}`,
        ticket,
      };
    }

    const updated = await tx.ticket.update({
      where: { id: ticket.id },
      data: {
        status: TicketStatus.CHECKED_IN,
        checkedInAt: new Date(),
        checkedInById: staffUserId,
      },
      include: {
        registration: {
          include: {
            event: true,
            user: { select: { name: true, email: true, college: true } },
          },
        },
      },
    });

    await tx.auditLog.create({
      data: {
        entity: 'Ticket',
        entityId: ticket.id,
        action: 'CHECK_IN',
        performedBy: staffUserId,
        newValues: { checkedInAt: new Date(), staffUserId },
      },
    });

    return { status: 'SUCCESS', message: 'Check-in confirmed!', ticket: updated };
  });
}
