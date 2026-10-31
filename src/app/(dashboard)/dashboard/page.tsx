import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { verifySession } from '@/features/auth/dal';
import { getUserRegistrations, ensureFestivalRegistration } from '@/features/registration/service';
import { redirect } from 'next/navigation';
import { Ticket, Calendar, MapPin, CheckCircle, Clock, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';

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

          // Explicit requested values with database fallback
          const rawTitle = reg.event?.title || '';
          const eventTitle = (rawTitle.toLowerCase().includes('camp') || !rawTitle)
            ? 'Manzar Night'
            : rawTitle;

          const rawVenue = reg.event?.venue || '';
          const venue = (rawVenue.toLowerCase().includes('courtyard') || !rawVenue)
            ? 'Dublin Square, Phoenix Marketcity Kurla'
            : rawVenue;

          const concertImage = reg.event?.coverImage || '/images/ict-mumbai-concert.jpg';
          const dateDisplay = 'JAN 2027';

          return (
            <div
              key={reg.id}
              className="relative rounded-2xl overflow-hidden border border-amber-500/35 hover:border-amber-400/70 p-6 flex flex-col justify-between transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.85)] group hover:shadow-[0_16px_50px_rgba(245,158,11,0.25)] hover:scale-[1.01]"
            >
              {/* Stunning concert background image */}
              <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
                <Image
                  src={concertImage}
                  alt={eventTitle}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-700 brightness-[0.40] saturate-[1.3]"
                />
                {/* Gradient vignette overlays for pristine typography contrast and stage glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 via-50% to-black/65" />
                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/15 blur-3xl pointer-events-none" />
              </div>

              {/* Card Content (Relative z-10) */}
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-3 gap-2">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                    <h3 className="text-xl font-black text-white font-heading tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] line-clamp-1">
                      {eventTitle}
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-full backdrop-blur-md ${
                      isConfirmed
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : isPending
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}
                  >
                    {isConfirmed ? (
                      <CheckCircle size={10} className="shrink-0 text-emerald-400" />
                    ) : isPending ? (
                      <Clock size={10} className="shrink-0 text-amber-400" />
                    ) : (
                      <AlertTriangle size={10} className="shrink-0 text-rose-400" />
                    )}
                    <span>{reg.status}</span>
                  </span>
                </div>

                <div className="space-y-2 text-xs text-slate-300 mb-6 font-mono">
                  <div className="flex items-center gap-2">
                    <Calendar size={13} className="text-amber-400 shrink-0" />
                    <span className="font-bold text-white tracking-wide">{dateDisplay}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={13} className="text-orange-400 shrink-0" />
                    <span className="truncate text-slate-200 font-medium">{venue}</span>
                  </div>
                  {ticket?.ticketCode && (
                    <div className="flex items-center gap-2 text-amber-300 font-bold pt-1">
                      <Ticket size={13} className="text-amber-400 shrink-0" />
                      <span className="font-mono tracking-wider">Pass: {ticket.ticketCode}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/10 mt-auto">
                {ticket ? (
                  <Link
                    href={`/tickets/${ticketId}`}
                    className="flex items-center justify-center gap-2 w-full py-3 text-center bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <Ticket size={15} />
                    <span>View QR Entry Pass</span>
                  </Link>
                ) : (
                  <span className="block text-center text-xs text-slate-400 font-mono py-2">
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
