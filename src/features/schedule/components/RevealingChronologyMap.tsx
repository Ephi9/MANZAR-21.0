'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CinematicLetterDrop } from '@/components/animations/AaaMotionPrimitives';
import {
  HeartHandshake,
  Compass,
  Trees,
  Flame,
  Palette,
  Waves,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  Ticket,
  LucideIcon,
} from 'lucide-react';

export interface MilestoneStage {
  id: number;
  stageBadge: string;
  title: string;
  category: string;
  dates: string;
  venue: string;
  description: string;
  bgImage: string;
  isFlagship?: boolean;
  isActive?: boolean;
  icon: LucideIcon;
  ctaText: string;
  ctaLink: string;
}

export interface DayScheduleItem {
  time: string;
  title: string;
  category: string;
  venue: string;
  description: string;
  slug?: string;
}

export interface FestivalDay {
  dayId: string;
  dayNumber: string;
  dateStr: string;
  theme: string;
  highlights: DayScheduleItem[];
}

export const FESTIVAL_STAGES: MilestoneStage[] = [
  {
    id: 1,
    stageBadge: 'STAGE 01',
    title: 'AWAAZ: Joy of Giving',
    category: 'COMMUNITY OUTREACH & DONATION',
    dates: '28 Sept – 2 Oct 2026',
    venue: 'Godrej Canteen, ICT Mumbai Campus',
    description:
      'Annual donation & community drive kicking off the festival season. Uniting students and faculty to support grassroots NGOs across Mumbai.',
    bgImage:
      'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80',
    icon: HeartHandshake,
    ctaText: 'View AWAAZ Drives',
    ctaLink: '/awaaz',
  },
  {
    id: 2,
    stageBadge: 'STAGE 02',
    title: 'Orientation & Induction',
    category: 'INAUGURAL CEREMONY & THEME REVEAL',
    dates: '31st December 2026',
    venue: 'K.V. Auditorium, ICT Mumbai',
    description:
      'The grand curtain raiser revealing the official MANZAR 21.0 theme, executive leadership team, and opening competition rulebooks.',
    bgImage:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    icon: Compass,
    ctaText: 'Explore Event Details',
    ctaLink: '/events/orientation-21',
  },
  {
    id: 3,
    stageBadge: 'STAGE 03',
    title: 'Mangrove Eco-Restoration',
    category: 'AWAAZ ENVIRONMENTAL INITIATIVE',
    dates: 'Pre-Fest (Dates TBA)',
    venue: 'Sewri & Mahim Wetland Belts',
    description:
      'Hands-on coastal conservation initiative protecting Mumbai vital mangrove ecosystem and urban biodiversity.',
    bgImage:
      'https://images.unsplash.com/photo-1544979590-37e9b47eb705?auto=format&fit=crop&w=1200&q=80',
    icon: Trees,
    ctaText: 'View Eco-Drives',
    ctaLink: '/awaaz',
  },
  {
    id: 4,
    stageBadge: 'MAIN STAGE',
    title: 'MANZAR 21.0 Cultural Arena',
    category: 'FLAGSHIP ARENA, COMPETITIONS & PRONITES',
    dates: '8 – 12 January 2027',
    venue: 'Dublin Square & ICT Mumbai Arena',
    description:
      'The monumental 5-day cultural arena spectacle. Featuring 10 inter-college national competitions, celebrity pronites, fashion runway, and band showdowns.',
    bgImage:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    isFlagship: true,
    isActive: true,
    icon: Flame,
    ctaText: 'Register for Competitions',
    ctaLink: '/register',
  },
  {
    id: 5,
    stageBadge: 'STAGE 04',
    title: 'Creative Camp & Masterclasses',
    category: 'ARTS, WORKSHOPS & INSTALLATIONS',
    dates: 'Festival Days (Dates TBA)',
    venue: 'Central Courtyard & Design Studios, ICT',
    description:
      'Immersive workshops spanning creative visual arts, live acoustic sets, interactive gaming lounges, and social mixers.',
    bgImage:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
    icon: Palette,
    ctaText: 'Explore Workshops',
    ctaLink: '/events',
  },
  {
    id: 6,
    stageBadge: 'STAGE 05',
    title: 'Shoreline Beach Cleanup',
    category: 'POST-FEST OCEAN RESTORATION',
    dates: 'Post-Fest (Dates TBA)',
    venue: 'Girgaon & Dadar Chowpatty Coastlines',
    description:
      'Traditional concluding social action drive leaving Mumbai beaches cleaner and restoring civic shorelines after the celebrations.',
    bgImage:
      'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80',
    icon: Waves,
    ctaText: 'View Community Drives',
    ctaLink: '/awaaz',
  },
];

export const FESTIVAL_DAYS: FestivalDay[] = [
  {
    dayId: 'day-1',
    dayNumber: 'DAY 01',
    dateStr: '8 January 2027',
    theme: 'The Awakening & Sonic Showdown',
    highlights: [
      {
        time: '10:00 AM – 12:30 PM',
        title: 'Grand Inaugural Ceremony & Torch Relay',
        category: 'CEREMONY',
        venue: 'K.V. Auditorium',
        description: 'Official opening ceremony, patron address, and unveiling of festival stages.',
      },
      {
        time: '02:00 PM – 06:30 PM',
        title: 'Bandwars: Live Band Showdown',
        category: 'MUSIC & BANDWARS',
        venue: 'Dublin Square Main Arena',
        description:
          'High-energy national rock and fusion bands clashing for the championship title.',
        slug: 'bandwars',
      },
      {
        time: '07:30 PM – 10:00 PM',
        title: 'Solo Instrumentals Finale',
        category: 'SOLO MUSIC',
        venue: 'Acoustic Stage',
        description:
          'Virtuoso performances across classical, fusion, and contemporary instruments.',
        slug: 'instrumentals',
      },
    ],
  },
  {
    dayId: 'day-2',
    dayNumber: 'DAY 02',
    dateStr: '9 January 2027',
    theme: 'Urban Rhythm & Spoken Soul',
    highlights: [
      {
        time: '11:00 AM – 03:00 PM',
        title: 'Open Mic: Poetry, Comedy & Storytelling',
        category: 'LITERARY & OPEN MIC',
        venue: 'Amphitheatre',
        description: 'Original poetry, standup comedy, and acoustic spoken word performances.',
        slug: 'open-mic',
      },
      {
        time: '03:30 PM – 07:30 PM',
        title: 'Street Dance Battle: 1v1 & Crew Showdowns',
        category: 'DANCE & STREET',
        venue: 'Underground Arena',
        description: 'High-octane cyphers, popping, locking, and breaking battles.',
        slug: 'street-dance-battle',
      },
      {
        time: '08:00 PM – 10:00 PM',
        title: 'DJ & EDM Arena Night',
        category: 'CONCERT',
        venue: 'Main Festival Ground',
        description:
          'Pounding electronic beats, laser spectacle, and energetic crowd celebrations.',
      },
    ],
  },
  {
    dayId: 'day-3',
    dayNumber: 'DAY 03',
    dateStr: '10 January 2027',
    theme: 'Celluloid Vision & Social Matrix',
    highlights: [
      {
        time: '10:00 AM – 01:00 PM',
        title: 'Cine-Maa: Film Screenings & Jury Review',
        category: 'FILM & CINEMA',
        venue: 'K.V. Auditorium',
        description:
          'Screening of top shortlisted student short films with celebrity director feedback.',
        slug: 'cine-maa',
      },
      {
        time: '02:00 PM – 05:30 PM',
        title: 'Mingle Matrix: Interactive Social Arena',
        category: 'INTERACTIVE SOCIAL GAME',
        venue: 'Courtyard Lawn',
        description: 'Speed networking, collaborative team challenges, and social puzzles.',
        slug: 'mingle-matrix',
      },
      {
        time: '06:00 PM – 10:00 PM',
        title: 'E-Clash: Esports Invitational Finale',
        category: 'GAMING & ESPORTS',
        venue: 'Gaming Arena',
        description: 'High-stakes tactical gaming showdown streamed live across festival displays.',
        slug: 'e-clash',
      },
    ],
  },
  {
    dayId: 'day-4',
    dayNumber: 'DAY 04',
    dateStr: '11 January 2027',
    theme: 'Choreographic Spectacle & Crown Glory',
    highlights: [
      {
        time: '11:00 AM – 04:00 PM',
        title: 'National Dance Competition: Solo & Group',
        category: 'DANCE & CHOREOGRAPHY',
        venue: 'Dublin Square Stage',
        description: 'Synchronized Bollywood, contemporary, and hip-hop group routines.',
        slug: 'dance-competition',
      },
      {
        time: '05:30 PM – 09:30 PM',
        title: 'Belladonna: Personality & Pageant Finale',
        category: 'FASHION & VOGUE',
        venue: 'Grand Runway Arena',
        description: 'Elegance, charisma, talent rounds, and crowning of Belladonna 21.0.',
        slug: 'belladonna-pageant',
      },
    ],
  },
  {
    dayId: 'day-5',
    dayNumber: 'DAY 05',
    dateStr: '12 January 2027',
    theme: 'The Grand Finale & Star Pronite',
    highlights: [
      {
        time: '02:00 PM – 06:00 PM',
        title: 'Fashion Show: National College Runway Clash',
        category: 'FASHION & VOGUE',
        venue: 'Grand Runway Arena',
        description: 'Couture collections, creative themes, and Best Walk honours.',
        slug: 'fashion-show',
      },
      {
        time: '06:30 PM – 07:30 PM',
        title: 'Valedictory & Awards Ceremony',
        category: 'AWARDS',
        venue: 'Main Arena',
        description:
          'Felicitation of competition champions, overall trophies, and sponsor gratitude.',
      },
      {
        time: '08:00 PM – 10:30 PM',
        title: 'Celebrity Headline Pronite Concert',
        category: 'FLAGSHIP PRONITE',
        venue: 'Dublin Square Main Arena',
        description: 'Massive star musical performance concluding MANZAR 21.0 in grand style.',
      },
    ],
  },
];

export function RevealingChronologyMap() {
  const [activeTab, setActiveTab] = useState<'stages' | 'days'>('stages');
  const [selectedDayId, setSelectedDayId] = useState<string>('day-1');
  const [selectedStageId, setSelectedStageId] = useState<number>(4);
  const prefersReducedMotion = useReducedMotion();

  const selectedDay = FESTIVAL_DAYS.find((d) => d.dayId === selectedDayId) || FESTIVAL_DAYS[0];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10 space-y-12">
      {/* 1. Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight font-heading text-[#F3EDE2] leading-[1.05]">
          <CinematicLetterDrop
            text="SCHEDULE & TIMELINE"
            delayStart={0.05}
            stagger={0.03}
            dropHeight={-40}
          />
        </h1>

        {/* View Mode Toggle Buttons */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('stages')}
            className={`px-5 sm:px-6 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'stages'
                ? 'bg-[#A06932] text-[#F3EDE2] shadow-[0_0_25px_rgba(160,105,50,0.45)] border border-[#c4894e]/40 scale-105'
                : 'bg-zinc-900/90 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700'
            }`}
          >
            Festival Stages Timeline
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('days')}
            className={`px-5 sm:px-6 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'days'
                ? 'bg-[#A06932] text-[#F3EDE2] shadow-[0_0_25px_rgba(160,105,50,0.45)] border border-[#c4894e]/40 scale-105'
                : 'bg-zinc-900/90 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700'
            }`}
          >
            Arena Days Breakdown (8–12 Jan)
          </button>
        </div>
      </div>

      {/* 2. Main Tab View 1: Festival Stages Timeline */}
      {activeTab === 'stages' && (
        <div className="relative pt-6">
          {/* Vertical glowing timeline center line (hidden on mobile, left-aligned) */}
          <div className="absolute top-10 bottom-10 left-4 sm:left-1/2 -translate-x-1/2 w-0.5 bg-linear-to-b from-zinc-800 via-[#A06932]/60 to-zinc-800 pointer-events-none" />

          <div className="space-y-12 sm:space-y-16 relative">
            {FESTIVAL_STAGES.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              const isSelected = selectedStageId === stage.id;
              const Icon = stage.icon;

              return (
                <div
                  key={stage.id}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12 pl-12 sm:pl-0 ${
                    isEven ? 'sm:flex-row-reverse text-left' : 'text-left'
                  }`}
                  onClick={() => setSelectedStageId(stage.id)}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 sm:top-1/2 sm:-translate-y-1/2 z-20 flex items-center justify-center">
                    <div
                      className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 border ${
                        isSelected || stage.isFlagship
                          ? 'bg-[#A06932] border-[#F3EDE2] text-[#F3EDE2] shadow-[0_0_20px_rgba(160,105,50,0.8)] scale-110'
                          : 'bg-zinc-950 border-zinc-700 text-zinc-400 hover:border-[#A06932] hover:text-[#A06932]'
                      }`}
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                  </div>

                  {/* Empty side for two-column balance on desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Stage Card */}
                  <div className="w-full sm:w-1/2 perspective-[1000px]">
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, x: isEven ? 28 : -28, scale: 0.97 }
                      }
                      whileInView={{ opacity: 1, x: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
                      className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden border p-6 sm:p-7 backdrop-blur-xl transition-all duration-500 cursor-pointer shadow-xl ${
                        stage.isFlagship
                          ? 'border-[#A06932] bg-zinc-950/90 shadow-[0_0_35px_rgba(160,105,50,0.22)]'
                          : isSelected
                            ? 'border-[#A06932]/70 bg-zinc-950/80 shadow-[0_0_25px_rgba(160,105,50,0.15)]'
                            : 'border-zinc-800/80 bg-zinc-950/70 hover:border-[#F5EDE0]/40'
                      }`}
                    >
                      {/* Subtle Ambient Card Background Image with Vignette */}
                      <div
                        className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:opacity-25 transition-opacity duration-700 pointer-events-none"
                        style={{ backgroundImage: `url(${stage.bgImage})` }}
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/90 to-transparent pointer-events-none" />

                      {/* Title & Description */}
                      <div className="relative z-10 space-y-2">
                        <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#F3EDE2] group-hover:text-white transition-colors">
                          {stage.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-body">
                          {stage.description}
                        </p>
                      </div>

                      {/* Date & Venue Meta */}
                      <div className="relative z-10 mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                        <div className="flex items-center gap-1.5 text-[#F3EDE2] font-semibold">
                          <Calendar className="w-3.5 h-3.5 text-[#A06932] shrink-0" />
                          <span>{stage.dates}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-zinc-400 truncate max-w-55">
                          <MapPin className="w-3.5 h-3.5 text-[#A06932] shrink-0" />
                          <span className="truncate">{stage.venue}</span>
                        </div>
                      </div>

                      {/* Action Link Button */}
                      <div className="relative z-10 mt-4 pt-1 flex justify-end">
                        <Link
                          href={stage.ctaLink}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#A06932] group-hover:text-amber-300 transition-colors"
                        >
                          <span>{stage.ctaText}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Main Tab View 2: Arena Days Breakdown (8–12 Jan 2027) */}
      {activeTab === 'days' && (
        <div className="space-y-8 pt-4">
          {/* Day selection tabs */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
            {FESTIVAL_DAYS.map((day) => {
              const isSelected = day.dayId === selectedDayId;
              return (
                <button
                  key={day.dayId}
                  type="button"
                  onClick={() => setSelectedDayId(day.dayId)}
                  className={`px-4 sm:px-6 py-3 rounded-2xl text-xs font-mono transition-all duration-300 cursor-pointer flex flex-col items-center gap-0.5 border ${
                    isSelected
                      ? 'bg-[#A06932] text-[#F3EDE2] border-[#c4894e] shadow-[0_0_20px_rgba(160,105,50,0.45)] scale-105'
                      : 'bg-zinc-950/80 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
                  }`}
                >
                  <span className="font-bold tracking-wider">{day.dayNumber}</span>
                  <span className="text-[10px] opacity-80">{day.dateStr.split(' ')[0]} Jan</span>
                </button>
              );
            })}
          </div>

          {/* Active Day Detail Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDay.dayId}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="bg-zinc-950/90 border border-zinc-800/90 rounded-3xl p-6 sm:p-10 space-y-8 backdrop-blur-xl shadow-2xl relative overflow-hidden"
            >
              {/* Header for the Day */}
              <div className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#A06932] font-bold">
                    {selectedDay.dayNumber} • {selectedDay.dateStr}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-[#F3EDE2]">
                    {selectedDay.theme}
                  </h2>
                </div>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#A06932] hover:bg-[#b57a3d] text-[#F3EDE2] text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(160,105,50,0.3)] shrink-0"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Get Passes &amp; Slots</span>
                </Link>
              </div>

              {/* List of Day Schedule Items */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {selectedDay.highlights.map((item, idx) => (
                  <motion.div
                    key={`${selectedDay.dayId}-${idx}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-[#F5EDE0]/45 p-5 space-y-3 transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <div className="flex items-center justify-end gap-2 text-xs font-mono">
                      <span className="flex items-center gap-1 text-[#A06932] font-semibold text-[11px]">
                        <Clock className="w-3 h-3" />
                        <span>{item.time}</span>
                      </span>
                    </div>

                    <h4 className="text-lg font-bold font-heading text-[#F3EDE2] group-hover:text-amber-300 transition-colors leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-xs text-zinc-400 font-body leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-1.5 text-zinc-400 truncate max-w-40">
                        <MapPin className="w-3 h-3 text-[#A06932] shrink-0" />
                        <span className="truncate">{item.venue}</span>
                      </div>

                      {item.slug && (
                        <Link
                          href={`/events/${item.slug}`}
                          className="text-[#A06932] hover:text-white font-bold inline-flex items-center gap-1 shrink-0 transition-colors"
                        >
                          <span>Rulebook</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* 4. Bottom Link Section */}
      <div className="pt-6 pb-2 text-center border-t border-zinc-900">
        <p className="text-xs text-zinc-500 font-mono">
          Official schedules are subject to final auditorium clearances. Registered participants
          receive live SMS &amp; email notifications.
        </p>
      </div>
    </div>
  );
}
export default RevealingChronologyMap;
