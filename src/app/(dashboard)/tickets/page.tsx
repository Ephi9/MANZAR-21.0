import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { verifySession } from '@/features/auth/dal';
import { prisma } from '@/lib/db';
import { ensureFestivalRegistration } from '@/features/registration/service';
import { redirect } from 'next/navigation';
import { Ticket, QrCode, ArrowRight, Calendar, MapPin, Sparkles } from 'lucide-react';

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
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">Digital Passes</h1>
          <p className="text-slate-400 text-sm mt-1">Festival passes, concert entries, and event credentials.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tickets.map((t) => {
          const passCode = t.ticketCode || t.id;
          const rawTitle = t.registration?.event?.title || '';
          const isCompetitionPreReg =
            rawTitle.toLowerCase().includes('camp') ||
            rawTitle.toLowerCase().includes('pre-registration') ||
            rawTitle.toLowerCase().includes('competitions') ||
            rawTitle.toLowerCase().includes('manzar night') ||
            !rawTitle;

          const eventTitle = isCompetitionPreReg
            ? 'MANZAR 21.0 Competitions'
            : rawTitle;

          const rawVenue = t.registration?.event?.venue || '';
          const venue = isCompetitionPreReg
            ? 'ICT Mumbai Campus (Main Arena & Auditoriums)'
            : rawVenue;

          const eventImage = t.registration?.event?.coverImage || '/images/gallery/events/live-performer-energy.jpg';
          const isValid = t.status === 'VALID';
          const isCheckedIn = t.status === 'CHECKED_IN';

          return (
            <Link
              href={`/tickets/${passCode}`}
              key={t.id}
              className="group relative overflow-hidden rounded-2xl border border-amber-500/35 hover:border-amber-400/70 p-6 flex flex-col justify-between transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.85)] hover:shadow-[0_16px_50px_rgba(245,158,11,0.25)] hover:scale-[1.01]"
            >
              {/* Vibrant competition background image */}
              <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
                <Image
                  src={eventImage}
                  alt={eventTitle}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-700 brightness-[0.40] saturate-[1.3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 via-50% to-black/65" />
                <div className="absolute top-0 right-0 w-44 h-44 bg-amber-500/15 blur-3xl pointer-events-none" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 group-hover:bg-amber-400 group-hover:text-black transition-colors backdrop-blur-md">
                    <QrCode size={22} />
                  </div>
                  <span
                    className={`px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-full backdrop-blur-md ${
                      isValid
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : isCheckedIn
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 mb-1">
                  <Sparkles size={14} className="text-amber-400 shrink-0" />
                  <h3 className="font-extrabold text-white text-lg group-hover:text-amber-300 transition-colors line-clamp-1 font-heading">
                    {eventTitle}
                  </h3>
                </div>

                <div className="space-y-1.5 text-xs text-slate-300 mb-4 font-mono">
                  <div className="flex items-center gap-1.5 text-white font-semibold">
                    <Calendar size={12} className="text-amber-400 shrink-0" />
                    <span>8-12 JAN 2027</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300 truncate">
                    <MapPin size={12} className="text-orange-400 shrink-0" />
                    <span className="truncate">{venue}</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-black/60 border border-white/10 backdrop-blur-sm flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Priority Pass ID</span>
                  <span className="font-mono text-xs font-bold text-amber-300">{passCode}</span>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/10 mt-6 flex items-center justify-between text-xs font-mono text-amber-400 group-hover:translate-x-1 transition-transform">
                <span className="font-bold">View Competition Pass &amp; QR</span>
                <ArrowRight size={14} />
              </div>
            </Link>
          );
        })}

        {tickets.length === 0 && (
          <div className="col-span-full py-14 px-6 text-center rounded-2xl bg-slate-900/40 border border-amber-500/20 text-slate-400 max-w-2xl mx-auto backdrop-blur-sm">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-4">
              <Ticket size={28} />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white font-heading mb-2">No Passes Issued As Of Now</h2>
            <p className="text-xs sm:text-sm text-slate-300 mb-2 leading-relaxed">
              Pre-registration for MANZAR 21.0 serves exclusively for early notifications and priority access for inter-college competitions (8–12 Jan 2027).
            </p>
            <p className="text-xs text-amber-400/90 font-mono mb-6 leading-relaxed">
              Entry passes and pronite concert tickets have not been released yet and will be announced closer to the festival.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold font-mono uppercase tracking-wider transition-all"
              >
                <span>Return to Dashboard</span>
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold font-mono uppercase tracking-wider transition-all border border-white/10"
              >
                <span>Browse Competitions</span>
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 rounded-xl bg-zinc-950/60 border border-white/10 text-center max-w-2xl mx-auto">
        <p className="text-xs text-slate-400 font-mono leading-relaxed">
          ✨ Pre-registration grants early notification &amp; priority access for inter-college competitions (8–12 Jan 2027). Concert passes &amp; pronite tickets will be released separately.
        </p>
      </div>
    </div>
  );
}
