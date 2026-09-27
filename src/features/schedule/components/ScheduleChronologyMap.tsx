'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  HeartHandshake,
  Compass,
  Trees,
  Droplets,
  Flame,
  Palette,
  Waves,
  LucideIcon,
  Navigation,
} from 'lucide-react';

export interface ChronologyStation {
  step: string;
  title: string;
  slug: string;
  category: string;
  isCSR: boolean;
  dateBadge: string;
  isAnnounced: boolean;
  venue: string;
  color: string;
  icon: LucideIcon;
}

export const CHRONOLOGY_LINEUP: ChronologyStation[] = [
  {
    step: '01',
    title: 'Joy of Giving',
    slug: 'joy-of-giving',
    category: 'AWAAZ CSR',
    isCSR: true,
    dateBadge: '28 Sep – 1 Oct (Active)',
    isAnnounced: true,
    venue: 'Godrej Canteen, ICT Mumbai',
    color: '#10b981',
    icon: HeartHandshake,
  },
  {
    step: '02',
    title: 'Orientation',
    slug: 'orientation-21',
    category: 'INAUGURAL CEREMONY',
    isCSR: false,
    dateBadge: 'Dates TBA',
    isAnnounced: false,
    venue: 'K.V. Auditorium, ICT Mumbai',
    color: '#f59e0b',
    icon: Compass,
  },
  {
    step: '03',
    title: 'Mangrove Cleanup',
    slug: 'mangrove-cleanup',
    category: 'AWAAZ CSR',
    isCSR: true,
    dateBadge: 'Dates TBA',
    isAnnounced: false,
    venue: 'Sewri & Mahim Wetlands',
    color: '#14b8a6',
    icon: Trees,
  },
  {
    step: '04',
    title: 'Blood Donation / Stem Cell Donation',
    slug: 'blood-donation-camp',
    category: 'AWAAZ CSR',
    isCSR: true,
    dateBadge: 'Dates TBA',
    isAnnounced: false,
    venue: 'Health Center & Old Quad',
    color: '#f43f5e',
    icon: Droplets,
  },
  {
    step: '05',
    title: 'Manzar Main Event',
    slug: 'manzar-main-event',
    category: 'ARENA FLAGSHIP',
    isCSR: false,
    dateBadge: 'Dates TBA',
    isAnnounced: false,
    venue: 'ICT Main Football Arena',
    color: '#d946ef',
    icon: Flame,
  },
  {
    step: '06',
    title: 'Camp',
    slug: 'camp-21',
    category: 'CREATIVE WORKSHOPS',
    isCSR: false,
    dateBadge: 'Dates TBA',
    isAnnounced: false,
    venue: 'ICT Central Courtyard',
    color: '#8b5cf6',
    icon: Palette,
  },
  {
    step: '07',
    title: 'Beach Cleanup',
    slug: 'beach-cleanup-21',
    category: 'AWAAZ CSR',
    isCSR: true,
    dateBadge: 'Dates TBA',
    isAnnounced: false,
    venue: 'Dadar Chowpatty Coast',
    color: '#0ea5e9',
    icon: Waves,
  },
];

export function ScheduleChronologyMap() {
  return (
    <div className="relative w-full text-white overflow-hidden pb-24">
      {/* Background Ambience Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-r from-emerald-600/10 via-amber-500/10 to-fuchsia-600/10 blur-[130px] pointer-events-none -z-10" />

      {/* Hero Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4 sm:pt-8 text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-white/5 border border-white/10 text-zinc-300 mb-4 backdrop-blur-md">
          <Navigation className="w-3.5 h-3.5 text-amber-400" />
          <span>MANZAR 21.0 • Chronology Line Path Map</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-100 to-zinc-500">
          FESTIVAL SCHEDULE
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto font-light">
          Official chronological lineup of the 7 stages. Calendar dates are to be announced.
        </p>
      </div>

      {/* Horizontal Overview Trail (Desktop Line Map) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-12 hidden lg:block">
        <div className="p-6 rounded-3xl bg-zinc-950/80 border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between relative">
            {/* Connecting Subway Line Rail */}
            <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-1 bg-gradient-to-r from-emerald-500 via-amber-400 via-rose-500 via-fuchsia-500 to-sky-400 rounded-full opacity-60 pointer-events-none -z-0" />

            {CHRONOLOGY_LINEUP.map((station) => {
              const IconComp = station.icon;
              return (
                <Link
                  key={station.step}
                  href={`/events/${station.slug}`}
                  className="group relative z-10 flex flex-col items-center text-center cursor-pointer max-w-[130px]"
                >
                  {/* Glowing Node Button */}
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center border-2 bg-zinc-950 shadow-lg transition-transform duration-200 group-hover:scale-110"
                    style={{
                      borderColor: station.color,
                      boxShadow: `0 0 20px ${station.color}40`,
                    }}
                  >
                    <IconComp className="w-5 h-5" style={{ color: station.color }} />
                  </div>

                  {/* Step & Title */}
                  <span
                    className="text-[10px] font-black uppercase tracking-wider mt-2.5"
                    style={{ color: station.color }}
                  >
                    STAGE {station.step}
                  </span>
                  <span className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 mt-0.5">
                    {station.title}
                  </span>

                  {/* Status */}
                  <span
                    className={`mt-1 text-[9px] px-2 py-0.5 rounded-full font-mono font-semibold border ${
                      station.isAnnounced
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                        : 'bg-white/5 border-white/10 text-zinc-400'
                    }`}
                  >
                    {station.dateBadge}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Single Chronology Path Map (Continuous Spine) */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative">
        {/* Continuous Left Spine Rail */}
        <div className="absolute left-8 sm:left-10 top-6 bottom-6 w-0.5 bg-gradient-to-b from-emerald-500 via-amber-400 via-teal-400 via-rose-500 via-fuchsia-500 via-violet-500 to-sky-400 opacity-60 rounded-full pointer-events-none -z-0" />

        {/* Chronological Stations */}
        <div className="space-y-4 sm:space-y-5">
          {CHRONOLOGY_LINEUP.map((station, idx) => {
            const IconComp = station.icon;

            return (
              <motion.div
                key={station.step}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative flex items-center gap-4 sm:gap-6 group"
              >
                {/* Node Station Marker */}
                <div className="relative z-10 shrink-0">
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex flex-col items-center justify-center border-2 bg-zinc-950 shadow-xl transition-transform duration-200 group-hover:scale-105"
                    style={{
                      borderColor: station.color,
                      boxShadow: `0 0 20px ${station.color}35`,
                    }}
                  >
                    <IconComp className="w-5 h-5 mb-0.5" style={{ color: station.color }} />
                    <span className="text-[9px] font-black text-white font-mono">
                      {station.step}
                    </span>
                  </div>
                </div>

                {/* Compact Station Card */}
                <Link
                  href={`/events/${station.slug}`}
                  className="flex-1 p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-white/10 hover:border-white/25 backdrop-blur-md transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group/card"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/10 font-mono">
                        STAGE {station.step}
                      </span>
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: `${station.color}15`,
                          color: station.color,
                        }}
                      >
                        {station.category}
                      </span>
                    </div>

                    <h2 className="text-base sm:text-lg font-bold font-heading text-white group-hover/card:text-amber-300 transition-colors">
                      {station.title}
                    </h2>

                    <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      <span>{station.venue}</span>
                    </div>
                  </div>

                  {/* Right side: Date Pill & Arrow */}
                  <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border ${
                        station.isAnnounced
                          ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                          : 'bg-amber-500/10 border-amber-500/25 text-amber-300'
                      }`}
                    >
                      {station.isAnnounced ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                      )}
                      <span>{station.dateBadge}</span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-white/5 group-hover/card:bg-white/10 flex items-center justify-center text-zinc-400 group-hover/card:text-white transition-colors">
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/card:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
