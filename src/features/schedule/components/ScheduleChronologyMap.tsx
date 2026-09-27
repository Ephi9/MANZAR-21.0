'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarClock,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  HeartHandshake,
  Compass,
  Trees,
  Droplets,
  Flame,
  Palette,
  Waves,
  Bell,
  CheckCircle2,
  Layers,
  LucideIcon,
} from 'lucide-react';
import { GeneralRegistrationForm } from '@/components/registration/GeneralRegistrationForm';

export interface MilestoneItem {
  id: string;
  stepNumber: string;
  title: string;
  slug: string;
  pillar: string;
  category: 'csr' | 'flagship';
  tagline: string;
  dateStatus: string;
  isDateAnnounced: boolean;
  dateDetails: string;
  venue: string;
  description: string;
  image: string;
  accent: {
    color: string;
    border: string;
    bg: string;
    glow: string;
    text: string;
    pillBg: string;
  };
  highlights: string[];
  icon: LucideIcon;
}

export const FESTIVAL_LINEUP_MILESTONES: MilestoneItem[] = [
  {
    id: 'milestone-01',
    stepNumber: '01',
    title: 'Joy of Giving',
    slug: 'joy-of-giving',
    pillar: 'AWAAZ CSR INITIATIVE',
    category: 'csr',
    tagline: 'Kindness, Donation & Warmth Drive (MANZAR 21.0 × RCKCM)',
    dateStatus: 'Dates Announced: 28th Sep – 1st Oct',
    isDateAnnounced: true,
    dateDetails: 'Daily 10:30 AM – 5:30 PM • Active Collection Drive',
    venue: 'Godrej Canteen, ICT Mumbai',
    description:
      'Kickstarting the 21.0 journey with empathy and generosity. Bring clothes, books, blankets, shoes, and stationery to brighten someone’s life. Every small contribution creates a meaningful ripple.',
    image: '/images/joy-of-giving.jpg',
    accent: {
      color: '#10b981',
      border: 'border-emerald-500/40 hover:border-emerald-400',
      bg: 'bg-emerald-950/30',
      glow: 'shadow-[0_0_30px_rgba(16,185,129,0.25)]',
      text: 'text-emerald-400',
      pillBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    },
    highlights: [
      'Clothes, blankets, books & stationery donations accepted',
      'Collaboration between MANZAR 21.0 and RCKCM',
      'Open to all students, faculty, staff, and visitors',
    ],
    icon: HeartHandshake,
  },
  {
    id: 'milestone-02',
    stepNumber: '02',
    title: 'Orientation',
    slug: 'orientation-21',
    pillar: 'LAUNCHPAD & CEREMONIAL',
    category: 'flagship',
    tagline: 'Official MANZAR 21.0 Inauguration & Grand Theme Reveal',
    dateStatus: 'Dates TBA (To Be Announced)',
    isDateAnnounced: false,
    dateDetails: 'Official Schedule Coming Soon • No Dates Out Yet',
    venue: 'K.V. Auditorium, ICT Mumbai',
    description:
      'Step into the grand inaugural ceremony of ICT Mumbai’s cultural festival! Experience the electrifying theme reveal, student council induction, high-energy flashmobs, exclusive trailer screenings, and interactive engagement.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    accent: {
      color: '#f59e0b',
      border: 'border-amber-500/40 hover:border-amber-400',
      bg: 'bg-amber-950/30',
      glow: 'shadow-[0_0_30px_rgba(245,158,11,0.25)]',
      text: 'text-amber-400',
      pillBg: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    },
    highlights: [
      'Official 21.0 Grand Theme & Visual Identity Reveal',
      'High-voltage student flashmob & performance showcases',
      'Orientation & delegate onboarding for all departments',
    ],
    icon: Compass,
  },
  {
    id: 'milestone-03',
    stepNumber: '03',
    title: 'Mangrove Cleanup',
    slug: 'mangrove-cleanup',
    pillar: 'AWAAZ CSR INITIATIVE',
    category: 'csr',
    tagline: 'Mangrove Coastal Wetland Restoration & Ecology Drive',
    dateStatus: 'Dates TBA (To Be Announced)',
    isDateAnnounced: false,
    dateDetails: 'Official Schedule Coming Soon • No Dates Out Yet',
    venue: 'Sewri & Mahim Mangrove Wetlands (ICT Gate 1 Assembly)',
    description:
      'Preserving Mumbai’s vital coastal wetlands and carbon sinks. Join fellow student volunteers, eco-scientists, and local conservationists to remove plastic debris, protect avian biodiversity, and restore mangrove soil.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    accent: {
      color: '#14b8a6',
      border: 'border-teal-500/40 hover:border-teal-400',
      bg: 'bg-teal-950/30',
      glow: 'shadow-[0_0_30px_rgba(20,184,166,0.25)]',
      text: 'text-teal-400',
      pillBg: 'bg-teal-500/10 text-teal-300 border-teal-500/30',
    },
    highlights: [
      'Eco-restoration of Mumbai mangrove shoreline wetlands',
      'Safety equipment, segregators & expert guidance provided',
      'Official Certificate of Environmental Action awarded',
    ],
    icon: Trees,
  },
  {
    id: 'milestone-04',
    stepNumber: '04',
    title: 'Blood & Stem Cell Donation',
    slug: 'blood-donation-camp',
    pillar: 'AWAAZ CSR INITIATIVE',
    category: 'csr',
    tagline: 'Annual Life-Saving Blood & Stem Cell Registry Drive',
    dateStatus: 'Dates TBA (To Be Announced)',
    isDateAnnounced: false,
    dateDetails: 'Official Schedule Coming Soon • No Dates Out Yet',
    venue: 'Health Center & Old Quad, ICT Mumbai',
    description:
      'Every drop counts, every match saves a human life. Certified medical teams from top government blood banks and stem cell registries join AWAAZ to create an accessible, hygienic, and uplifting donation ecosystem on campus.',
    image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=80',
    accent: {
      color: '#f43f5e',
      border: 'border-rose-500/40 hover:border-rose-400',
      bg: 'bg-rose-950/30',
      glow: 'shadow-[0_0_30px_rgba(244,63,94,0.25)]',
      text: 'text-rose-400',
      pillBg: 'bg-rose-500/10 text-rose-300 border-rose-500/30',
    },
    highlights: [
      'Certified medical supervision & sterile blood bank infrastructure',
      'National Stem Cell Registry painless cheek-swab onboarding',
      'Government donor card, certificates & post-donation nourishment',
    ],
    icon: Droplets,
  },
  {
    id: 'milestone-05',
    stepNumber: '05',
    title: 'Manzar Main Event',
    slug: 'manzar-main-event',
    pillar: 'ARENA FLAGSHIP & STAR NIGHTS',
    category: 'flagship',
    tagline: 'The Ultimate 3-Day Cultural Arena Spectacle & Pronites',
    dateStatus: 'Dates TBA (To Be Announced)',
    isDateAnnounced: false,
    dateDetails: 'Official Schedule Coming Soon • No Dates Out Yet',
    venue: 'ICT Main Football Arena & Amphitheatre, Mumbai',
    description:
      'The zenith of MANZAR 21.0! Three days and nights of high-octane energy, celebrity headliner concerts, national inter-college dance faceoffs, roaring rock band wars, high fashion runway showcases, and campus street carnivals.',
    image: '/images/ict-mumbai-concert.jpg',
    accent: {
      color: '#d946ef',
      border: 'border-fuchsia-500/50 hover:border-fuchsia-400',
      bg: 'bg-fuchsia-950/35',
      glow: 'shadow-[0_0_40px_rgba(217,70,239,0.35)]',
      text: 'text-fuchsia-400',
      pillBg: 'bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/30',
    },
    highlights: [
      'Star Celebrity Pronite Concerts with world-class lighting & sound',
      'Nationwide inter-collegiate competitions across 30+ arts domains',
      'Carnival food arena, immersive visual arts & esports pavilions',
    ],
    icon: Flame,
  },
  {
    id: 'milestone-06',
    stepNumber: '06',
    title: 'Camp',
    slug: 'camp-21',
    pillar: 'WORKSHOPS & MASTERCLASS PAVILION',
    category: 'flagship',
    tagline: 'CAMP: Creative Arts, Open Canvas & Masterclass Retreat',
    dateStatus: 'Dates TBA (To Be Announced)',
    isDateAnnounced: false,
    dateDetails: 'Official Schedule Coming Soon • No Dates Out Yet',
    venue: 'ICT Central Courtyard & Fine Arts Arena',
    description:
      'Immerse your senses in creativity. CAMP brings interactive mural painting, digital illustration sprints, clay sculpting workshops, photography walkabouts, and open-air art installations guided by acclaimed industry mentors.',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
    accent: {
      color: '#8b5cf6',
      border: 'border-violet-500/40 hover:border-violet-400',
      bg: 'bg-violet-950/30',
      glow: 'shadow-[0_0_30px_rgba(139,92,246,0.25)]',
      text: 'text-violet-400',
      pillBg: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
    },
    highlights: [
      'Live masterclasses in fine arts, pottery & concept design',
      'Open canvas walls for collective student mural creation',
      'Mentor critiques, masterclass certificates & free art kits',
    ],
    icon: Palette,
  },
  {
    id: 'milestone-07',
    stepNumber: '07',
    title: 'Beach Cleanup',
    slug: 'beach-cleanup-21',
    pillar: 'AWAAZ CSR INITIATIVE',
    category: 'csr',
    tagline: 'Coastal Beach Cleanup & Marine Conservation Drive',
    dateStatus: 'Dates TBA (To Be Announced)',
    isDateAnnounced: false,
    dateDetails: 'Official Schedule Coming Soon • No Dates Out Yet',
    venue: 'Dadar Chowpatty Coast (ICT Main Gate Assembly)',
    description:
      'Guarding Mumbai’s shorelines and marine life from non-biodegradable plastics. A massive morning mobilization bringing together hundreds of passionate student volunteers to cleanse the coast and advocate for clean oceans.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    accent: {
      color: '#0ea5e9',
      border: 'border-sky-500/40 hover:border-sky-400',
      bg: 'bg-sky-950/30',
      glow: 'shadow-[0_0_30px_rgba(14,165,233,0.25)]',
      text: 'text-sky-400',
      pillBg: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
    },
    highlights: [
      'Targeted micro-plastic and coastal debris segregation',
      'Massive student and citizen participation drive',
      'Breakfast, refreshments & official volunteer certification',
    ],
    icon: Waves,
  },
];

export function ScheduleChronologyMap() {
  const [filter, setFilter] = useState<'all' | 'csr' | 'flagship'>('all');
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>('milestone-01');
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  const filteredMilestones = FESTIVAL_LINEUP_MILESTONES.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const handleOpenRegister = (_milestone?: MilestoneItem) => {
    setIsRegisterModalOpen(true);
  };

  const scrollToMilestone = (id: string) => {
    setActiveMilestoneId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="relative w-full text-white overflow-hidden pb-24">
      {/* Background Ambience & Constellation Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-amber-500/10 via-indigo-600/15 to-purple-600/10 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-1/3 w-[600px] h-[600px] bg-emerald-600/10 blur-[130px] pointer-events-none -z-10" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      {/* Hero Header Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 text-center">
        {/* Top Badges */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-white/5 border border-white/15 backdrop-blur-md text-zinc-300 mb-6 shadow-lg shadow-black/50"
        >
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-amber-300">MANZAR 21.0</span>
          <span className="text-zinc-500">•</span>
          <span className="text-zinc-200">Official Lineup Path Map</span>
          <span className="text-zinc-500">•</span>
          <span className="text-emerald-400">7 Chronological Stages</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-heading tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-100 to-zinc-500 drop-shadow-sm"
        >
          FESTIVAL SCHEDULE
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-zinc-300 max-w-3xl mx-auto font-light leading-relaxed mb-8"
        >
          Follow the verified chronological journey of MANZAR 21.0. From impactful social drives across Mumbai to the electrifying cultural arena finale.
        </motion.p>

        {/* Prominent "Dates Not Out Yet" Information Notice Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="max-w-3xl mx-auto rounded-2xl bg-gradient-to-r from-amber-950/40 via-zinc-950/80 to-amber-950/40 border border-amber-500/30 p-4 sm:p-5 backdrop-blur-xl shadow-xl shadow-amber-950/20 text-left mb-12 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 shrink-0">
            <CalendarClock className="w-6 h-6 animate-pulse" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                Official Notice
              </span>
              <span className="text-sm font-semibold text-white">
                Dates Are Not Out Yet (TBA)
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Except for the active <strong className="text-emerald-400 font-semibold">Joy of Giving</strong> donation drive (28 Sep – 1 Oct), formal calendar dates for all upcoming milestones are currently pending official clearance. The line path below illustrates the <span className="text-amber-300 font-medium">exact chronological sequence</span>. Exact dates and time slots will update automatically here!
            </p>
          </div>
          <button
            onClick={() => handleOpenRegister()}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-amber-400/30 shrink-0 cursor-pointer text-center"
          >
            Get Date Alerts
          </button>
        </motion.div>

        {/* Quick Station Navigation Strip (Horizontal Timeline preview) */}
        <div className="mb-10 w-full overflow-x-auto pb-4 no-scrollbar">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-2xl bg-zinc-900/80 border border-white/10 backdrop-blur-xl">
            <span className="text-[11px] font-black uppercase tracking-wider text-zinc-400 px-2 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              Path:
            </span>
            {FESTIVAL_LINEUP_MILESTONES.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <React.Fragment key={item.id}>
                  <button
                    onClick={() => scrollToMilestone(item.id)}
                    className={`group flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      activeMilestoneId === item.id
                        ? 'bg-white/15 text-white border border-white/30 shadow-md shadow-black'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
                      style={{ backgroundColor: `${item.accent.color}25`, color: item.accent.color }}
                    >
                      <IconComp className="w-3 h-3" />
                    </span>
                    <span className="whitespace-nowrap">{item.title}</span>
                  </button>
                  {idx < FESTIVAL_LINEUP_MILESTONES.length - 1 && (
                    <span className="text-zinc-600 font-mono text-xs select-none">→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-16">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              filter === 'all'
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-lg shadow-amber-500/25 scale-105'
                : 'bg-zinc-900/90 text-zinc-300 hover:text-white hover:bg-zinc-800 border border-white/10'
            }`}
          >
            All 7 Milestones
          </button>
          <button
            onClick={() => setFilter('csr')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              filter === 'csr'
                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/25 scale-105'
                : 'bg-zinc-900/90 text-zinc-300 hover:text-white hover:bg-zinc-800 border border-white/10'
            }`}
          >
            🌱 Awaaz CSR Drives (4)
          </button>
          <button
            onClick={() => setFilter('flagship')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              filter === 'flagship'
                ? 'bg-fuchsia-500 text-black shadow-lg shadow-fuchsia-500/25 scale-105'
                : 'bg-zinc-900/90 text-zinc-300 hover:text-white hover:bg-zinc-800 border border-white/10'
            }`}
          >
            🎪 Cultural & Flagship (3)
          </button>
        </div>
      </div>

      {/* Main Chronology Line Path Map Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        {/* Continuous Center Glowing Spine Conduit (Desktop) */}
        <div className="hidden md:block absolute left-1/2 top-4 bottom-12 -translate-x-1/2 w-1 pointer-events-none -z-0">
          <div className="w-full h-full bg-gradient-to-b from-emerald-500 via-amber-400 via-rose-500 via-fuchsia-500 via-violet-500 to-sky-400 opacity-60 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
          {/* Animated Glowing Light Bead traveling down the conduit */}
          <motion.div
            className="w-3 h-8 -ml-1 rounded-full bg-white shadow-[0_0_20px_#ffffff]"
            animate={{
              y: ['0%', '100%'],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Continuous Left Spine Conduit (Mobile) */}
        <div className="md:hidden absolute left-6 sm:left-8 top-4 bottom-12 w-1 pointer-events-none -z-0">
          <div className="w-full h-full bg-gradient-to-b from-emerald-500 via-amber-400 via-rose-500 via-fuchsia-500 to-sky-400 opacity-60 rounded-full shadow-[0_0_12px_rgba(245,158,11,0.4)]" />
        </div>

        {/* Milestone Steps Loop */}
        <div className="space-y-16 md:space-y-24">
          {filteredMilestones.map((milestone, index) => {
            const isEven = index % 2 === 0;
            const Icon = milestone.icon;

            return (
              <motion.div
                key={milestone.id}
                id={milestone.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                } group`}
              >
                {/* Central Waypoint Node Marker */}
                {/* Desktop: Exact Center Node */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-20 items-center justify-center">
                  <div className="relative">
                    {/* Pulsing ring */}
                    <div
                      className="absolute -inset-2.5 rounded-full animate-ping opacity-40"
                      style={{ backgroundColor: milestone.accent.color }}
                    />
                    {/* Ambient Glow */}
                    <div
                      className="w-14 h-14 rounded-full flex flex-col items-center justify-center border-2 bg-zinc-950 shadow-2xl transition-transform duration-300 group-hover:scale-110"
                      style={{
                        borderColor: milestone.accent.color,
                        boxShadow: `0 0 25px ${milestone.accent.color}60`,
                      }}
                    >
                      <Icon className="w-5 h-5 mb-0.5" style={{ color: milestone.accent.color }} />
                      <span className="text-[9px] font-black tracking-tighter text-white">
                        {milestone.stepNumber}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mobile: Left Node Marker */}
                <div className="md:hidden absolute left-6 sm:left-8 -translate-x-1/2 top-7 z-20">
                  <div
                    className="w-10 h-10 rounded-full flex flex-col items-center justify-center border-2 bg-zinc-950 shadow-lg"
                    style={{
                      borderColor: milestone.accent.color,
                      boxShadow: `0 0 15px ${milestone.accent.color}50`,
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: milestone.accent.color }} />
                    <span className="text-[8px] font-bold text-white leading-none">
                      {milestone.stepNumber}
                    </span>
                  </div>
                </div>

                {/* Content Card Side (Half Width on Desktop) */}
                <div
                  className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                    isEven ? 'md:pr-12 lg:pr-16 text-left md:text-right' : 'md:pl-12 lg:pl-16 text-left'
                  }`}
                >
                  <div
                    className={`rounded-3xl p-6 sm:p-8 bg-zinc-950/85 border ${milestone.accent.border} backdrop-blur-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 relative overflow-hidden group/card`}
                    style={{
                      boxShadow: `0 10px 40px -15px ${milestone.accent.color}25`,
                    }}
                  >
                    {/* Background Subtle Image Banner with Gradient */}
                    <div className="absolute top-0 right-0 left-0 h-32 opacity-25 group-hover/card:opacity-35 transition-opacity duration-500 overflow-hidden pointer-events-none -z-0">
                      <Image
                        src={milestone.image}
                        alt={milestone.title}
                        fill
                        className="object-cover object-center filter saturate-150"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/80 to-zinc-950" />
                    </div>

                    {/* Milestone Header Badges */}
                    <div
                      className={`relative z-10 flex flex-wrap items-center gap-2 mb-4 ${
                        isEven ? 'md:justify-end' : 'justify-start'
                      }`}
                    >
                      {/* Step Stage Badge */}
                      <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/10 text-white border border-white/15">
                        STAGE {milestone.stepNumber} OF 07
                      </span>

                      {/* Pillar / Category Badge */}
                      <span
                        className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${milestone.accent.pillBg}`}
                      >
                        {milestone.pillar}
                      </span>
                    </div>

                    {/* Milestone Title */}
                    <div className="relative z-10 mb-2">
                      <h2 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white group-hover/card:text-amber-300 transition-colors">
                        {milestone.title}
                      </h2>
                      <p className="text-xs sm:text-sm font-medium text-zinc-400 mt-1">
                        {milestone.tagline}
                      </p>
                    </div>

                    {/* Date Status Card Pill (Very Clear TBA or Active) */}
                    <div
                      className={`relative z-10 my-4 p-3 rounded-2xl border flex items-center gap-3 ${
                        milestone.isDateAnnounced
                          ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                          : 'bg-amber-950/30 border-amber-500/35 text-amber-200'
                      }`}
                    >
                      <div
                        className={`p-2 rounded-xl shrink-0 ${
                          milestone.isDateAnnounced ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                        }`}
                      >
                        {milestone.isDateAnnounced ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <Clock className="w-5 h-5 text-amber-400 animate-spin-slow" />
                        )}
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                          <span>{milestone.dateStatus}</span>
                          {!milestone.isDateAnnounced && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/30 text-amber-200 font-mono">
                              NO DATES YET
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-zinc-400 font-medium">
                          {milestone.dateDetails}
                        </div>
                      </div>
                    </div>

                    {/* Venue Badge */}
                    <div
                      className={`relative z-10 flex items-center gap-2 text-xs font-medium text-zinc-300 mb-4 ${
                        isEven ? 'md:justify-end' : 'justify-start'
                      }`}
                    >
                      <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{milestone.venue}</span>
                    </div>

                    {/* Narrative Description */}
                    <p className="relative z-10 text-xs sm:text-sm text-zinc-300 leading-relaxed mb-5 font-light">
                      {milestone.description}
                    </p>

                    {/* Key Highlights */}
                    <div className="relative z-10 mb-6 text-left">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                        Key Highlights:
                      </div>
                      <ul className="space-y-1.5">
                        {milestone.highlights.map((hl, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                              style={{ backgroundColor: milestone.accent.color }}
                            />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div
                      className={`relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center gap-3 ${
                        isEven ? 'md:justify-end' : 'justify-start'
                      }`}
                    >
                      <Link
                        href={`/events/${milestone.slug}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all duration-200 border border-white/15 hover:border-white/30 cursor-pointer"
                      >
                        <span>View Event Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={() => handleOpenRegister(milestone)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-black font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-md hover:scale-105"
                        style={{
                          backgroundColor: milestone.accent.color,
                          boxShadow: `0 4px 15px ${milestone.accent.color}40`,
                        }}
                      >
                        <Bell className="w-3.5 h-3.5" />
                        <span>Pre-Register / Get Alerts</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Empty side for desktop balance */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA / Stay Informed Banner */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-24">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl p-8 sm:p-10 bg-gradient-to-b from-zinc-900/90 via-zinc-950 to-black border border-white/15 text-center relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-1/4 w-72 h-72 bg-amber-500/10 blur-[90px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-fuchsia-500/10 blur-[90px] rounded-full pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400/10 text-amber-300 border border-amber-400/30 mb-4">
            <Bell className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
            <span>Never Miss An Announcement</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-black font-heading tracking-tight text-white mb-4">
            Want Dates & Registrations Sent Directly To You?
          </h3>
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mb-8 font-light leading-relaxed">
            As soon as the festival committee locks official calendar dates, competition schedules, and star lineup announcements, registered attendees get notified first.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => handleOpenRegister()}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 text-black font-extrabold text-sm uppercase tracking-wider transition-all duration-200 shadow-xl shadow-amber-500/25 hover:scale-105 cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Pre-Register For Updates</span>
            </button>

            <Link
              href="/events"
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm uppercase tracking-wider transition-all duration-200 border border-white/20 hover:border-white/40 cursor-pointer flex items-center gap-2"
            >
              <span>Explore All Events</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Embedded Registration Form Modal */}
      <AnimatePresence>
        {isRegisterModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl"
            >
              <GeneralRegistrationForm
                isModal={true}
                onClose={() => setIsRegisterModalOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
