import React from 'react';
import Link from 'next/link';
import { verifySession } from '@/features/auth/dal';
import { getUserRegistrations, ensureFestivalRegistration } from '@/features/registration/service';
import { redirect } from 'next/navigation';
import { Ticket, Calendar, MapPin, CheckCircle, Clock, AlertTriangle, ArrowRight } from 'lucide-react';

export default async function DashboardPage() {
  const session = await verifySession();

  if (!session.isAuth || !session.userId) {
    redirect('/login');
  }

  // Ensure user has at least one active festival registration pass
  await ensureFestivalRegistration(session.userId).catch(() => null);

  let registrations: any[] = [];
  try {
    registrations = await getUserRegistrations(session.userId);
  } catch (err) {
    console.warn('Could not fetch registrations:', err);
  }

  return (
    <div className="space-y-8 px-4 sm:px-6 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">My Festival Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Manage your event registrations, digital passes, and gate credentials.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold font-mono uppercase tracking-wider transition-all"
          >
            <span>Browse More Events</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {registrations.map((reg) => {
          const ticket = reg.tickets?.[0];
          const ticketId = ticket?.ticketCode || ticket?.id || reg.id;
          const isConfirmed = reg.status === 'CONFIRMED';
          const isPending = reg.status === 'PENDING';

          return (
            <div
              key={reg.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 flex flex-col justify-between backdrop-blur-sm transition-all shadow-xl"
            >
              <div>
                <div className="flex justify-between items-start mb-3 gap-2">
                  <h3 className="text-lg font-bold text-white line-clamp-1">{reg.event?.title || 'MANZAR 21.0 Event'}</h3>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-full ${
                      isConfirmed
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : isPending
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}
                  >
                    {isConfirmed ? (
                      <CheckCircle size={10} className="shrink-0" />
                    ) : isPending ? (
                      <Clock size={10} className="shrink-0" />
                    ) : (
                      <AlertTriangle size={10} className="shrink-0" />
                    )}
                    <span>{reg.status}</span>
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-400 mb-6 font-mono">
                  {reg.event?.startDate && (
                    <div className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-indigo-400 shrink-0" />
                      <span>{new Date(reg.event.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                  )}
                  {reg.event?.venue && (
                    <div className="flex items-center gap-1.5 truncate">
                      <MapPin size={13} className="text-rose-400 shrink-0" />
                      <span className="truncate">{reg.event.venue}</span>
                    </div>
                  )}
                  {ticket?.ticketCode && (
                    <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                      <Ticket size={13} className="text-amber-400 shrink-0" />
                      <span>Pass: {ticket.ticketCode}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 mt-auto">
                {ticket ? (
                  <Link
                    href={`/tickets/${ticketId}`}
                    className="flex items-center justify-center gap-2 w-full py-2.5 text-center bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-orange-500/20"
                  >
                    <Ticket size={14} />
                    <span>View QR Entry Pass</span>
                  </Link>
                ) : (
                  <span className="block text-center text-xs text-slate-500 font-mono py-2">
                    Pass Generating...
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {registrations.length === 0 && (
          <div className="col-span-full py-16 text-center rounded-2xl bg-slate-900/40 border border-slate-800 text-slate-400">
            <Ticket size={36} className="mx-auto text-slate-600 mb-3" />
            <p className="text-sm font-medium text-white mb-1">No event registrations found</p>
            <p className="text-xs text-slate-500 mb-4">You have not registered for any festival activities yet.</p>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-black text-xs font-bold"
            >
              Explore Events
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
