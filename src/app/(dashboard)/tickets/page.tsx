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
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">My Digital Passes</h1>
          <p className="text-slate-400 text-sm mt-1">All your verified MANZAR 21.0 entry passes and access codes.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tickets.map((t) => {
          const passCode = t.ticketCode || t.id;
          const rawTitle = t.registration?.event?.title || '';
          const eventTitle = (rawTitle.toLowerCase().includes('camp') || !rawTitle)
            ? 'Manzar Night'
            : rawTitle;

          const rawVenue = t.registration?.event?.venue || '';
          const venue = (rawVenue.toLowerCase().includes('courtyard') || !rawVenue)
            ? 'Dublin Square, Phoenix Marketcity Kurla'
            : rawVenue;

          const concertImage = t.registration?.event?.coverImage || '/images/ict-mumbai-concert.jpg';
          const isValid = t.status === 'VALID';
          const isCheckedIn = t.status === 'CHECKED_IN';

          return (
            <Link
              href={`/tickets/${passCode}`}
              key={t.id}
              className="group relative overflow-hidden rounded-2xl border border-amber-500/35 hover:border-amber-400/70 p-6 flex flex-col justify-between transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.85)] hover:shadow-[0_16px_50px_rgba(245,158,11,0.25)] hover:scale-[1.01]"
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
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Ticket Code</span>
                  <span className="font-mono text-xs font-bold text-amber-300">{passCode}</span>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/10 mt-6 flex items-center justify-between text-xs font-mono text-amber-400 group-hover:translate-x-1 transition-transform">
                <span className="font-bold">View Full Pass &amp; QR</span>
                <ArrowRight size={14} />
              </div>
            </Link>
          );
        })}

        {tickets.length === 0 && (
          <div className="col-span-full py-16 text-center rounded-2xl bg-slate-900/40 border border-slate-800 text-slate-400">
            <Ticket size={36} className="mx-auto text-slate-600 mb-3" />
            <p className="text-sm font-medium text-white mb-1">No digital passes found</p>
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
