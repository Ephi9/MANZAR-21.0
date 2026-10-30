import React from 'react';
import Link from 'next/link';
import { verifySession } from '@/features/auth/dal';
import { prisma } from '@/lib/db';
import { ensureFestivalRegistration } from '@/features/registration/service';
import { redirect } from 'next/navigation';
import { Ticket, QrCode, ArrowRight } from 'lucide-react';

export default async function TicketsPage() {
  const session = await verifySession();

  if (!session.isAuth || !session.userId) {
    redirect('/login');
  }

  // Ensure delegate has at least one active ticket
  await ensureFestivalRegistration(session.userId).catch(() => null);

  let tickets: any[] = [];
  try {
    tickets = await prisma.ticket.findMany({
      where: {
        registration: {
          userId: session.userId,
        },
      },
      include: {
        registration: {
          include: {
            event: true,
          },
        },
      },
      orderBy: { id: 'desc' },
    });
  } catch (err) {
    console.warn('Error fetching tickets:', err);
  }

  return (
    <div className="space-y-8 px-4 sm:px-6 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">My Digital Passes</h1>
          <p className="text-slate-400 text-sm mt-1">All your verified MANZAR 21.0 entry passes and access codes.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tickets.map((t) => {
          const passCode = t.ticketCode || t.id;
          const eventTitle = t.registration?.event?.title || 'MANZAR 21.0 Festival Pass';
          const venue = t.registration?.event?.venue || 'ICT Mumbai Campus';
          const isValid = t.status === 'VALID';
          const isCheckedIn = t.status === 'CHECKED_IN';

          return (
            <Link
              href={`/tickets/${passCode}`}
              key={t.id}
              className="group bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 flex flex-col justify-between backdrop-blur-sm transition-all hover:scale-[1.01] shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                    <QrCode size={24} />
                  </div>
                  <span
                    className={`px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-full ${
                      isValid
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : isCheckedIn
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>

                <h3 className="font-bold text-white text-base mb-1 group-hover:text-amber-400 transition-colors line-clamp-1">
                  {eventTitle}
                </h3>
                <p className="text-xs text-slate-400 mb-3 truncate">{venue}</p>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Ticket Code</span>
                  <span className="font-mono text-xs font-bold text-amber-300">{passCode}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 mt-6 flex items-center justify-between text-xs font-mono text-amber-400 group-hover:translate-x-1 transition-transform">
                <span>View Full Pass &amp; QR</span>
                <ArrowRight size={14} />
              </div>
            </Link>
          );
        })}

        {tickets.length === 0 && (
          <div className="col-span-full py-16 text-center rounded-2xl bg-slate-900/40 border border-slate-800 text-slate-400">
            <Ticket size={36} className="mx-auto text-slate-600 mb-3" />
            <p className="text-sm font-medium text-white mb-1">No ticket passes found</p>
            <p className="text-xs text-slate-500 mb-4">You have not been issued any digital event tickets yet.</p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-black text-xs font-bold"
            >
              Go to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
