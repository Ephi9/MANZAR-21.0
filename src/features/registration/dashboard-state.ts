import type { RegistrationStatus, Ticket } from '@prisma/client';

export function registrationEntryState(registration: { status: RegistrationStatus; tickets: Pick<Ticket, 'ticketCode' | 'status'>[] }) {
  const pass = registration.status === 'CONFIRMED'
    ? registration.tickets.find(ticket => ticket.status === 'VALID' || ticket.status === 'CHECKED_IN')
    : undefined;
  const label = pass?.status === 'CHECKED_IN' ? 'Checked in'
    : registration.status === 'CONFIRMED' ? 'Confirmed'
    : registration.status === 'PENDING' ? 'Pending confirmation'
    : registration.status === 'WAITLISTED' ? 'Waitlisted' : 'Cancelled';
  return { pass, label };
}
