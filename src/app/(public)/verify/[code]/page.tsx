import React from 'react';
import { prisma } from '@/lib/db';
import { VerifyClientView } from './VerifyClientView';

interface VerifyPageProps {
  params: Promise<{ code: string }>;
}

export const dynamic = 'force-dynamic';

export default async function GateVerifyPage({ params }: VerifyPageProps) {
  const { code } = await params;
  const cleanCode = code ? decodeURIComponent(code).trim().toUpperCase() : '';

  // 1. Look up ticket in database (STRICTLY READ-ONLY: Never mutate on GET)
  const ticket = await prisma.ticket.findFirst({
    where: {
      OR: [
        { ticketCode: cleanCode },
        { qrToken: cleanCode.toLowerCase() },
      ],
    },
    include: {
      registration: {
        include: {
          event: true,
          user: true,
        },
      },
    },
  });

  // Calculate status without modifying database
  let initialStatus: 'VALID' | 'ALREADY_CHECKED_IN' | 'INVALID' = 'INVALID';
  let checkedInTime = '';

  if (ticket) {
    if (ticket.status === 'CHECKED_IN') {
      initialStatus = 'ALREADY_CHECKED_IN';
      checkedInTime = ticket.checkedInAt
        ? new Date(ticket.checkedInAt).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
          })
        : 'Earlier today';
    } else if (ticket.status === 'VALID') {
      initialStatus = 'VALID';
    }
  }

  const attendee = ticket?.registration?.user
    ? {
        name: ticket.registration.user.name,
        college: ticket.registration.user.college,
        phone: ticket.registration.user.phone,
      }
    : null;

  const event = ticket?.registration?.event
    ? {
        title: ticket.registration.event.title,
      }
    : null;

  return (
    <VerifyClientView
      initialStatus={initialStatus}
      cleanCode={cleanCode}
      checkedInTime={checkedInTime}
      attendee={attendee}
      event={event}
    />
  );
}
