'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, MapPin, Users, ArrowLeft, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { MagneticWrapper } from '@/components/animations/MagneticWrapper';

interface Props {
  event: {
    id: string;
    title: string;
    slug: string;
    description: string;
    category?: { name: string; color?: string | null } | null;
    startDate: string | Date;
    endDate?: string | Date | null;
    registrationDeadline?: string | Date | null;
    venue?: string | null;
    registrationFee: number | string;
    capacity: number;
    soldCount: number;
    status: string;
    coverImage?: string | null;
    rules?: string | null;
    eligibility?: string | null;
    isTeamEvent?: boolean;
    minTeamSize?: number;
    maxTeamSize?: number;
    coordinator?: { name: string; email?: string | null; phone?: string | null } | null;
    isCurrentTenure?: boolean;
    tenureBadge?: string;
    edition?: string;
  };
}

export function EventDetailPage({ event }: Props) {
  const {
    title,
    slug,
    description,
    category,
    startDate,
    endDate,
    registrationDeadline,
    venue,
    registrationFee,
    capacity,
    soldCount,
    status,
    coverImage,
    rules,
    eligibility,
    isTeamEvent,
    minTeamSize,
    maxTeamSize,
    coordinator,
    isCurrentTenure,
    tenureBadge,
  } = event;

  const isPastEdition = !isCurrentTenure || status === 'COMPLETED';
  const spotsLeft = Math.max(0, capacity - soldCount);
  const isRegistrationOpen =
    !isPastEdition &&
    status === 'PUBLISHED' &&
    spotsLeft > 0 &&
    (!registrationDeadline || new Date() <= new Date(registrationDeadline));

  return (
    <div className="min-h-screen bg-black text-white pb-24 selection:bg-amber-400 selection:text-black">
      {/* Hero Header - Mobile Responsive */}
      <div className="relative h-[48vh] min-h-[360px] md:h-[65vh] md:min-h-[480px] w-full bg-slate-950 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: coverImage ? `url(${coverImage})` : 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
            opacity: 0.6,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        
        {/* Navigation Back */}
        <div className="absolute top-24 left-4 md:left-12 z-20">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 hover:bg-black/90 border border-white/10 text-xs font-semibold tracking-wider uppercase text-slate-300 hover:text-white backdrop-blur-md transition-all"
            data-cursor="BACK"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Event Universe
          </Link>
        </div>

        {/* Title and Category */}
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-2.5 flex-wrap mb-4">
              {isCurrentTenure ? (
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-[0_0_20px_rgba(251,191,36,0.6)] border border-amber-300">
                  <span>✨</span> MANZAR 21.0
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-slate-900/90 text-slate-400 border border-slate-700/60 backdrop-blur-md">
                  <span>🏛️</span> PREVIOUS YEARS ARCHIVE / PAST EDITION
                </span>
              )}

              {category && (
                <span
                  className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-lg"
                  style={{
                    backgroundColor: `${category.color || '#6366f1'}33`,
                    color: category.color || '#a5b4fc',
                    borderColor: `${category.color || '#6366f1'}66`,
                    borderWidth: '1px',
                  }}
                >
                  {category.name}
                </span>
              )}
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight font-heading max-w-4xl leading-tight">
              {title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left 2 Cols: Details, Rules, Eligibility */}
        <div className="lg:col-span-2 space-y-10">
          {/* Event Official Poster (if available) */}
          {coverImage && (
            <div className="rounded-2xl overflow-hidden border border-slate-800/80 bg-slate-900/40 p-3 md:p-4 flex items-center justify-center backdrop-blur-sm">
              <img
                src={coverImage}
                alt={`${title} Official Poster`}
                className="max-h-[550px] w-auto rounded-xl object-contain shadow-2xl"
              />
            </div>
          )}

          <section className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
            <h2 className="text-xl font-bold mb-4 font-heading text-white flex items-center gap-2">
              About the Event
            </h2>
            <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed text-sm md:text-base whitespace-pre-wrap font-body">
              {description}
            </div>
          </section>

          {rules && (
            <section className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
              <h2 className="text-xl font-bold mb-4 font-heading text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-400" />
                {slug === 'joy-of-giving' || slug === 'blood-donation-camp' ? 'Donation Guidelines & Details' : 'Rules & Regulations'}
              </h2>
              <div className="prose prose-invert max-w-none text-slate-300 whitespace-pre-wrap text-sm md:text-base leading-relaxed">
                {rules}
              </div>
            </section>
          )}

          {eligibility && (
            <section className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
              <h2 className="text-xl font-bold mb-3 font-heading text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Eligibility
              </h2>
              <p className="text-slate-300 text-sm md:text-base">{eligibility}</p>
            </section>
          )}

          {coordinator && (
            <section className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
              <h2 className="text-xl font-bold mb-3 font-heading text-white">Event Coordinator</h2>
              <p className="text-slate-200 font-medium">{coordinator.name}</p>
              {coordinator.email && <p className="text-slate-400 text-sm">{coordinator.email}</p>}
              {coordinator.phone && <p className="text-slate-400 text-sm">{coordinator.phone}</p>}
            </section>
          )}
        </div>

        {/* Right Col: Sticky Action Box */}
        <div className="space-y-6">
          <div className="sticky top-28 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 backdrop-blur-xl shadow-2xl">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
                {isPastEdition ? 'Admission Mode' : 'Event Edition'}
              </span>
              <div className="text-3xl sm:text-4xl font-black text-white font-mono mt-1">
                {isPastEdition
                  ? 'PAST ARCHIVE'
                  : 'MANZAR 21.0'}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-800 text-sm">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400">Date &amp; Schedule</p>
                  <p className="font-semibold text-white">
                    {slug === 'joy-of-giving'
                      ? '28th September – 1st October 2026'
                      : isCurrentTenure
                      ? 'Dates To Be Announced (TBA)'
                      : startDate
                      ? new Date(startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
                      : 'Dates TBA'}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {slug === 'joy-of-giving'
                      ? '10:30 AM – 5:30 PM IST Daily'
                      : isCurrentTenure
                      ? 'Official schedule to be announced'
                      : 'Past Edition Archive'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400">Venue</p>
                  <p className="font-semibold text-white">{venue || 'Institute of Chemical Technology, Mumbai'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400">Format &amp; Team Size</p>
                  <p className="font-semibold text-white">
                    {isTeamEvent ? `Team (${minTeamSize || 2} - ${maxTeamSize || 8} Members)` : 'Individual Entry'}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              {isPastEdition ? (
                <div className="space-y-3">
                  <div className="w-full py-4 bg-slate-800/80 border border-slate-700/60 text-slate-300 text-center font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2">
                    <span>🏛️</span>
                    <span>Past Edition Archive • Concluded</span>
                  </div>
                  <p className="text-[11px] text-center text-slate-400 font-mono leading-relaxed">
                    Preserved from past MANZAR festival archives. Explore active 21.0 initiatives below.
                  </p>
                  <Link
                    href="/awaaz"
                    className="block w-full py-3 bg-emerald-950/80 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/40 text-center font-bold rounded-xl transition-all text-xs uppercase tracking-wider"
                  >
                    View Active AWAAZ Drives &rarr;
                  </Link>
                </div>
              ) : (category?.name === 'CSR' || slug === 'joy-of-giving' || slug === 'blood-donation-camp' || slug === 'mangrove-cleanup' || slug === 'beach-cleanup-21') ? (
                <div className="w-full py-4 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-center font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2">
                  <span>🌿</span>
                  <span>Open For All • Walk-in Participation</span>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-full py-3.5 bg-zinc-900/90 border border-amber-400/30 text-amber-300 text-center font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2">
                    <span>✨</span>
                    <span>Registrations Starting Soon</span>
                  </div>
                  <p className="text-[11px] text-center text-slate-400 leading-relaxed font-mono">
                    Individual event registrations open shortly. Pre-register for MANZAR 21.0 on the home page for official festival updates.
                  </p>
                  <Link
                    href="/#pre-register"
                    className="block w-full py-3.5 bg-gradient-to-r from-amber-400 via-amber-500 to-indigo-600 text-black text-center font-extrabold rounded-2xl shadow-lg hover:opacity-95 transition-all text-xs uppercase tracking-widest"
                  >
                    General Pre-Registration &rarr;
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
