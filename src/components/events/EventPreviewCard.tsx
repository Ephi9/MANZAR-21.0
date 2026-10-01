'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Calendar, ArrowUpRight } from 'lucide-react';

interface EventProps {
  event: {
    id: string;
    title: string;
    slug: string;
    description?: string | null;
    category?: { name: string; color?: string | null } | null;
    startDate: string | Date;
    venue?: string | null;
    status: string;
    coverImage?: string | null;
    registrationFee?: number | string;
    isTeamEvent?: boolean;
    soldCount?: number;
    capacity?: number;
    isCurrentTenure?: boolean;
    tenureBadge?: string;
    edition?: string;
  };
}

export function EventPreviewCard({ event }: EventProps) {
  const {
    title,
    slug,
    description,
    category,
    startDate,
    coverImage,
    isCurrentTenure,
  } = event;

  // Format clean brochure description for the card preview
  const cleanDescription = description
    ? description
        .replace(/^[🪩✨🩸🌱🌊🎪🎨\s]+/, '')
        .replace(/^[A-Z0-9\s:×!]+(PRESENTS|INITIATIVE|CEREMONY|SPECTACLE)[^\n]*\n+/i, '')
        .split('\n')
        .filter((l) => l.trim() && !l.startsWith('📅') && !l.startsWith('⏰') && !l.startsWith('📍') && !l.startsWith('✨'))
        .join(' ')
        .trim() || description
    : '';

  return (
    <Link href={`/events/${slug}`} className="block group h-full">
      <Card
        tilt={true}
        variant="glass"
        className="relative h-[460px] border-white/10 group-hover:border-amber-400/50 transition-all duration-500 overflow-hidden shadow-xl"
      >
        {/* Background Image Layer */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
          style={{
            backgroundImage: coverImage
              ? `url(${coverImage})`
              : 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/80 to-black/35" />

        {/* Card Body with strict flex spacing */}
        <div className="relative z-10 flex flex-col justify-between h-full p-6">
          {/* Top Badges */}
          <div className="flex items-center justify-between gap-2 w-full">
            <div className="flex items-center gap-1.5 flex-wrap">
              {isCurrentTenure ? (
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-[0_0_15px_rgba(251,191,36,0.5)] border border-amber-300">
                  ✨ MANZAR 21.0
                </span>
              ) : (
                <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900/90 text-slate-400 border border-slate-700/60 backdrop-blur-md">
                  PAST EDITION
                </span>
              )}

              {category && (
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full backdrop-blur-md shadow-lg truncate max-w-[130px]"
                  style={{
                    backgroundColor: `${category.color || '#6366f1'}33`,
                    color: category.color || '#a5b4fc',
                    borderColor: `${category.color || '#6366f1'}55`,
                    borderWidth: '1px',
                  }}
                >
                  {category.name}
                </span>
              )}
            </div>

            <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 text-slate-300 backdrop-blur-md shrink-0">
              {isCurrentTenure ? 'Featured' : 'Archive'}
            </span>
          </div>

          {/* Flexible Middle Spacer */}
          <div className="flex-1 min-h-[20px]" />

          {/* Content Info */}
          <div className="flex flex-col gap-3 pt-4 bg-gradient-to-t from-black/95 via-black/85 to-transparent -mx-6 -mb-6 p-6 rounded-b-xl backdrop-blur-[4px]">
            <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors font-heading leading-snug line-clamp-2">
              {title}
            </h3>

            {/* Authentic Brochure Excerpt / Description directly inside the Card */}
            {cleanDescription && (
              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-normal">
                {cleanDescription}
              </p>
            )}

            {/* Schedule Date */}
            <div className="text-xs text-slate-400 flex items-center gap-2 font-mono">
              <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">
                {slug === 'joy-of-giving'
                  ? '28 Sep – 01 Oct 2026'
                  : isCurrentTenure
                  ? 'Dates To Be Announced (TBA)'
                  : startDate
                  ? new Date(startDate).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  : 'Dates TBA'}
              </span>
            </div>

            {/* Bottom Row Action */}
            <div className="flex items-center justify-between pt-3 border-t border-white/10 mt-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <span className="text-[10px] font-mono text-zinc-400 uppercase">
                  {isCurrentTenure ? 'Official 21.0' : 'Brochure Archive'}
                </span>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-amber-400 group-hover:text-amber-300 transition-colors uppercase tracking-wider inline-flex items-center gap-1">
                  Explore Details
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
