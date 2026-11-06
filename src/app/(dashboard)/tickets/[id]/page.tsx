import React from 'react';
import { TicketPass } from '@/features/tickets/components/TicketPass';
import { prisma } from '@/lib/db';
import QRCode from 'qrcode';

export default async function TicketViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let dbTicket = null;
  try {
    dbTicket = await prisma.ticket.findFirst({
      where: {
        OR: [
          { id },
          { ticketCode: id.toUpperCase() },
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
  } catch (err) {
    console.warn('Error fetching ticket from database:', err);
  }

  const rawTitle = dbTicket?.registration?.event?.title || '';
  const title = (rawTitle.toLowerCase().includes('camp') || !rawTitle)
    ? 'Manzar Night'
    : rawTitle;

  const rawVenue = dbTicket?.registration?.event?.venue || '';
  const venue = (rawVenue.toLowerCase().includes('courtyard') || !rawVenue)
    ? 'Dublin Square, Phoenix Marketcity Kurla'
    : rawVenue;

  const ticketData = {
    id: dbTicket?.id || id,
    ticketCode: dbTicket?.ticketCode || `MNZ21-${id.substring(0, 6).toUpperCase()}`,
    status: dbTicket?.status || 'VALID',
    event: {
      title,
      date: dbTicket?.registration?.event?.startDate || new Date('2027-01-08T18:00:00Z'),
      time: '06:00 PM IST',
      venue,
    },
    user: {
      name: dbTicket?.registration?.user?.name || 'Festival Delegate',
    },
  };

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://manzar21.me';
  const verificationUrl = `${appUrl}/verify/${ticketData.ticketCode}`;
  let qrDataUrl = '';
  try {
    qrDataUrl = await QRCode.toDataURL(verificationUrl, {
      errorCorrectionLevel: 'H',
      width: 400,
      margin: 2,
    });
  } catch {
    qrDataUrl = '';
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] py-8 px-4">
      <div className="mb-8 text-center print:hidden">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Your Official Festival Pass</h1>
        <p className="text-slate-400 mt-2 text-xs sm:text-sm">Present this secure digital ticket or QR code at the entrance gates.</p>
      </div>
      <TicketPass ticket={ticketData} qrDataUrl={qrDataUrl} />
    </div>
  );
}
