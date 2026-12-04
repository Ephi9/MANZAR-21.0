import React from 'react';
import { verifySession } from '@/features/auth/dal';
import { redirect } from 'next/navigation';
import { OFFICIAL_MANZAR_EVENTS } from '@/features/events/constants';
import { TicketPass } from '@/features/tickets/components/TicketPass';
import { prisma } from '@/lib/db';
import QRCode from 'qrcode';

export default async function TicketViewPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await verifySession();
  if (!session.isAuth || !session.userId) redirect('/login');
  const { id } = await params;

  let dbTicket = null;
  try {
    dbTicket = await prisma.ticket.findFirst({
      where: {
        registration: { userId: session.userId, deletedAt: null },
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
          <h1 className="text-xl font-extrabold text-white font-heading mb-2">No Active Pass Found</h1>
          <p className="text-xs sm:text-sm text-slate-300 mb-3 leading-relaxed">
            This pass could not be located or has not yet been confirmed. Please verify your registration status or browse the competitions to register.
          </p>
          <p className="text-xs text-amber-400 font-mono mb-6">
            Official registrations for MANZAR 21.0 competitions are active.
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

  const official = OFFICIAL_MANZAR_EVENTS.find(event => event.slug === dbTicket.registration.event.slug);

  const ticketData = {
    id: dbTicket?.id || id,
    ticketCode: dbTicket?.ticketCode || `MNZ21-${id.substring(0, 6).toUpperCase()}`,
    status: dbTicket?.status || 'VALID',
    event: {
      title: official?.title || dbTicket.registration.event.title,
      date: official?.startDate || dbTicket.registration.event.startDate,
      dateLabel: official?.dateLabel,
      time: official?.scheduleDetail || 'Time TBA',
      venue: official?.venue || dbTicket.registration.event.venue || 'Venue TBA',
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
