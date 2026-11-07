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

  if (!dbTicket) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] py-12 px-4 text-center">
        <div className="max-w-md w-full p-8 rounded-2xl bg-zinc-950/80 border border-amber-500/25 shadow-2xl backdrop-blur-md">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🎫</span>
          </div>
          <h1 className="text-xl font-extrabold text-white font-heading mb-2">No Active Pass Issued</h1>
          <p className="text-xs sm:text-sm text-slate-300 mb-3 leading-relaxed">
            All passes have been withdrawn as passes have not been released yet. Pre-registration for MANZAR 21.0 serves exclusively for early notifications and priority booking for competitions.
          </p>
          <p className="text-xs text-amber-400 font-mono mb-6">
            Concert passes and competitive event credentials will be announced subsequently.
          </p>
          <a
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold font-mono text-xs uppercase tracking-wider rounded-xl transition-all"
          >
            Return to Dashboard
          </a>
        </div>
      </div>
    );
  }

  const rawTitle = dbTicket?.registration?.event?.title || '';
  const isCompetitionPreReg =
    rawTitle.toLowerCase().includes('camp') ||
    rawTitle.toLowerCase().includes('pre-registration') ||
    rawTitle.toLowerCase().includes('competitions') ||
    rawTitle.toLowerCase().includes('manzar night') ||
    !rawTitle;

  const title = isCompetitionPreReg
    ? 'MANZAR 21.0 Competitions'
    : rawTitle;

  const rawVenue = dbTicket?.registration?.event?.venue || '';
  const venue = isCompetitionPreReg
    ? 'ICT Mumbai Campus (Main Arena & Auditoriums)'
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
