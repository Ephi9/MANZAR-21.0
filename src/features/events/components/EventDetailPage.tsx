'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Calendar,
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Ticket,
  Trophy,
  Users,
} from 'lucide-react';
import { MANZAR_SECRETARIES, getEventTheme } from '@/features/events/constants';
import type { EventCoordinatorContact, EventStructuredRulebook } from '@/features/events/types';
import {
  EventRulebookSections,
  CoordinatorContactsSection,
} from './EventRulebookSections';
import {
  CinematicLetterDrop,
  HudCornerBrackets,
  SectionEntrance,
} from '@/components/animations/AaaMotionPrimitives';

export { MANZAR_SECRETARIES };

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
    coordinator?: { name: string; email?: string | null; phone?: string | null; role?: string | null } | null;
    coordinators?: EventCoordinatorContact[] | null;
    isCurrentTenure?: boolean;
    tenureBadge?: string;
    edition?: string;
    dateLabel?: string;
    scheduleDetail?: string;
    feeLabel?: string;
    prizeLabel?: string;
    participationLabel?: string;
    isFeeTba?: boolean;
    isPrizeTba?: boolean;
    isScheduleTba?: boolean;
    rulebook?: EventStructuredRulebook;
  };
}

const CSR_SLUGS = new Set([
  'joy-of-giving',
  'blood-donation-camp',
  'mangrove-cleanup',
  'beach-cleanup-21',
]);

export function EventDetailPage({ event }: Props) {
  const {
    title,
    slug,
    description,
    category,
    status,
    coverImage,
    rules,
    eligibility,
    venue,
    coordinators,
    isCurrentTenure,
    dateLabel,
    scheduleDetail,
    feeLabel,
    prizeLabel,
    participationLabel,
    isFeeTba,
    isPrizeTba,
    rulebook,
  } = event;

  const isPastEdition = !isCurrentTenure || status === 'COMPLETED';
  const isCsrEvent = category?.name === 'CSR' || CSR_SLUGS.has(slug);
  const eventTheme = getEventTheme(slug);

  const displayDate =
    dateLabel ||
    (isCurrentTenure ? 'Dates To Be Announced (TBA)' : 'Concluded Past Edition');

  const displayScheduleDetail =
    scheduleDetail ||
    (isCurrentTenure ? 'Official schedule to be announced' : 'Past Edition Archive');

  return (
    <div className="min-h-screen bg-black text-white pb-24 selection:bg-amber-400 selection:text-black">
      {/* Hero Header - Mobile Responsive */}
      <div className="relative h-[48vh] min-h-90 md:h-[65vh] md:min-h-120 w-full bg-slate-950 overflow-hidden">
        {/* Ambient floating glow in hero */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[#A06932]/15 blur-[140px] pointer-events-none animate-float-slow z-0" />
        <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-amber-500/10 blur-[120px] pointer-events-none animate-float-reverse z-0" />

        <motion.div
          initial={{ scale: 1.09, opacity: 0.25 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: coverImage
              ? `url(${coverImage})`
              : 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
          }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/45 to-transparent" />

        {/* Navigation Back */}
        <div className="absolute top-24 left-4 md:left-12 z-20">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 hover:bg-black/90 border border-white/10 text-xs font-semibold tracking-wider uppercase text-slate-300 hover:text-white backdrop-blur-md transition-all"
            data-cursor="BACK"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Events
          </Link>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black tracking-tight font-heading max-w-4xl leading-[1.15] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
              <CinematicLetterDrop
                text={title}
                delayStart={0.08}
                stagger={0.032}
                dropHeight={-42}
                charClassName={`bg-linear-to-r ${eventTheme.gradient} bg-clip-text text-transparent`}
              />
            </h1>
            {rulebook?.subtitle && (
              <p className="mt-2 text-sm sm:text-lg font-mono text-zinc-300/90 max-w-3xl">
                {rulebook.subtitle}
              </p>
            )}
          </motion.div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 mt-10 md:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Left 2 Cols: Structured Rulebook OR Fallback Details */}
        <div className="lg:col-span-2 space-y-8 order-last lg:order-first">
          {rulebook ? (
            <EventRulebookSections
              slug={slug}
              rulebook={rulebook}
              coordinators={coordinators}
              feeLabel={feeLabel}
              prizeLabel={prizeLabel}
              isFeeTba={isFeeTba}
              isPrizeTba={isPrizeTba}
            />
          ) : (
            <>
              <SectionEntrance variant="glitch-lock">
                <section className="bg-zinc-950/40 rounded-2xl p-6 md:p-8 backdrop-blur-sm space-y-4">
                  <h2 className={`text-2xl font-black font-heading bg-linear-to-r ${eventTheme.gradient} bg-clip-text text-transparent inline-block drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]`}>
                    About the Event
                  </h2>
                  <div className="prose prose-invert max-w-none text-zinc-300 leading-relaxed text-sm md:text-base whitespace-pre-wrap font-body">
                    {description}
                  </div>
                </section>
              </SectionEntrance>

              {eligibility && (
                <SectionEntrance variant="shutter">
                  <section className="bg-zinc-950/40 rounded-2xl p-6 md:p-8 backdrop-blur-sm space-y-4">
                    <h2 className={`text-2xl font-black font-heading flex items-center gap-2.5 bg-linear-to-r ${eventTheme.gradient} bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]`}>
                      <Users className="w-5 h-5" style={{ color: eventTheme.accent }} aria-hidden="true" />
                      <span>Eligibility</span>
                    </h2>
                    <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                      {eligibility}
                    </p>
                  </section>
                </SectionEntrance>
              )}

              {rules && (
                <SectionEntrance variant="terminal-boot">
                  <section className="bg-zinc-950/40 rounded-2xl p-6 md:p-8 backdrop-blur-sm space-y-4">
                    <h2 className={`text-2xl font-black font-heading flex items-center gap-2.5 bg-linear-to-r ${eventTheme.gradient} bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]`}>
                      <ShieldCheck className="w-5 h-5" style={{ color: eventTheme.accent }} aria-hidden="true" />
                      <span>
                        {slug === 'joy-of-giving' || slug === 'blood-donation-camp'
                          ? 'Donation Guidelines & Details'
                          : 'Rules & Regulations'}
                      </span>
                    </h2>
                    <div className="prose prose-invert max-w-none text-zinc-300 whitespace-pre-wrap text-sm md:text-base leading-relaxed">
                      {rules}
                    </div>
                  </section>
                </SectionEntrance>
              )}

              <CoordinatorContactsSection coordinators={coordinators} slug={slug} />
            </>
          )}
        </div>

        {/* Right Col: Sticky Quick-Facts & Registration Action Box (First on Mobile) */}
        <aside className="space-y-6 order-first lg:order-last" aria-label="Event summary and registration">
          <motion.div
            initial={{ opacity: 0, x: 32, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="group relative lg:sticky lg:top-28 bg-zinc-950/90 border border-zinc-800/80 hover:border-zinc-700/80 rounded-3xl p-6 md:p-7 space-y-5 backdrop-blur-xl shadow-2xl transition-all duration-500 overflow-hidden"
          >
            <HudCornerBrackets colorClass="border-white/15 group-hover:border-[#F5EDE0]/55" size={12} />
            <div className="space-y-4 text-sm">
              {/* Date & Schedule */}
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 shrink-0 mt-0.5" style={{ color: eventTheme.accent }} aria-hidden="true" />
                <div>
                  <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Date &amp; Schedule</p>
                  <p className="font-semibold text-[#F3EDE2]">{displayDate}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{displayScheduleDetail}</p>
                </div>
              </div>

              {/* Venue */}
              {venue && (
                <div className="flex items-start gap-3 pt-3">
                  <MapPin className="w-5 h-5 shrink-0 mt-0.5" style={{ color: eventTheme.accent }} aria-hidden="true" />
                  <div>
                    <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Venue</p>
                    <p className="font-semibold text-[#F3EDE2]">{venue}</p>
                  </div>
                </div>
              )}

              {/* Participation / Team Format */}
              {participationLabel && (
                <div className="flex items-start gap-3 pt-3">
                  <Users className="w-5 h-5 shrink-0 mt-0.5" style={{ color: eventTheme.accent }} aria-hidden="true" />
                  <div>
                    <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Participation</p>
                    <p className="font-semibold text-[#F3EDE2]">{participationLabel}</p>
                  </div>
                </div>
              )}

              {/* Registration Fee & Prize Pool */}
              {(feeLabel || prizeLabel) && (
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-zinc-800/80">
                  {feeLabel && (
                    <div className="rounded-xl bg-black/60 border border-zinc-800 p-3 space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                        <Ticket className="w-3.5 h-3.5 text-[#A06932]" aria-hidden="true" />
                        <span>Fee</span>
                      </span>
                      <p className="text-sm font-bold font-mono text-[#F3EDE2]">
                        {feeLabel}
                      </p>
                    </div>
                  )}

                  {prizeLabel && (
                    <div className="rounded-xl bg-black/60 border border-zinc-800 p-3 space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5 text-[#A06932]" aria-hidden="true" />
                        <span>Prize Pool</span>
                      </span>
                      <p className="text-sm font-bold font-mono text-[#F3EDE2]">
                        {prizeLabel}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-zinc-800">
              {isPastEdition ? (
                <div className="space-y-3">
                  <div className="w-full py-4 bg-zinc-900/80 border border-zinc-800 text-zinc-300 text-center font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2">
                    <span>🏛️</span>
                    <span>Past Edition Archive • Concluded</span>
                  </div>
                  <p className="text-[11px] text-center text-zinc-400 font-mono leading-relaxed">
                    Preserved from past MANZAR festival archives. Explore active 21.0 initiatives below.
                  </p>
                  <Link
                    href="/awaaz"
                    className="block w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-[#F3EDE2] border border-zinc-700 text-center font-bold rounded-xl transition-all text-xs uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98]"
                  >
                    View Active AWAAZ Drives &rarr;
                  </Link>
                </div>
              ) : isCsrEvent ? (
                <div className="w-full py-4 bg-zinc-900/80 border border-zinc-800 text-[#F3EDE2] text-center font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2">
                  <span>🌿</span>
                  <span>Open For All • Walk-in Participation</span>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-full py-3 bg-black/60 border border-[#A06932]/50 text-[#A06932] text-center font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(160,105,50,0.18)] animate-pulse-glow">
                    <span>✨</span>
                    <span>
                      {rulebook?.isCompleteTba
                        ? 'Details Available Soon'
                        : slug === 'cine-maa'
                        ? 'Online Submissions Open'
                        : 'Registrations Open'}
                    </span>
                  </div>
                  <p className="text-[11px] text-center text-zinc-400 leading-relaxed font-mono">
                    Official registrations are now live. Register below to secure your competition slot and confirm your participation.
                  </p>
                  <div className="space-y-2 pt-1">
                    <Link
                      href={`/register/${slug}`}
                      className="relative block w-full py-3.5 bg-[#A06932] hover:bg-[#b57a3d] text-[#F3EDE2] font-bold text-center rounded-xl shadow-[0_4px_20px_rgba(160,105,50,0.4)] hover:shadow-[0_8px_30px_rgba(160,105,50,0.6)] transition-all duration-300 text-xs uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] overflow-hidden group border border-[#c4894e]/30"
                    >
                      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                      <span className="relative z-10">Register for {title} &rarr;</span>
                    </Link>
                    <Link
                      href="/cart"
                      className="block w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white text-center font-medium rounded-xl transition-all duration-200 text-xs font-mono hover:border-white/20"
                    >
                      Multi-Event Registration Cart
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </aside>
      </div>
    </div>
  );
}
