'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Calendar, MapPin, Users } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface EventProps {
  event: {
    id: string;
    title: string;
    slug: string;
    category?: { name: string; color?: string | null } | null;
    startDate: string | Date;
    venue?: string | null;
    status: string;
    coverImage?: string | null;
    registrationFee: number | string;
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
    category,
    startDate,
    venue,
    status,
    coverImage,
    registrationFee,
    isTeamEvent,
    soldCount = 0,
    capacity = 100,
    isCurrentTenure,
    tenureBadge,
  } = event;

  const spotsLeft = Math.max(0, capacity - soldCount);
  const isSoldOut = spotsLeft <= 0;

  return (
    <Link href={`/events/${slug}`} className="block group h-full">
      <Card
        tilt={true}
        variant="glass"
        className="relative h-[430px] border-white/10 group-hover:border-indigo-500/50 transition-colors"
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
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/75 to-black/30" />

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

            <span
              className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full border shrink-0 ${
                !isCurrentTenure || status === 'COMPLETED'
                  ? 'bg-slate-800/80 text-slate-400 border-slate-700/60'
                  : isSoldOut
                  ? 'bg-red-500/20 text-red-400 border-red-500/30'
                  : status === 'PUBLISHED'
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
              }`}
            >
              {!isCurrentTenure || status === 'COMPLETED'
                ? 'Concluded'
                : isSoldOut
                ? 'Sold Out'
                : status === 'PUBLISHED'
                ? 'Open'
                : status}
            </span>
          </div>

          {/* Flexible Middle Spacer */}
          <div className="flex-1 min-h-[30px]" />

          {/* Content Info */}
          <div className="flex flex-col gap-2.5 pt-4 bg-gradient-to-t from-black/85 via-black/60 to-transparent -mx-6 -mb-6 p-6 rounded-b-xl backdrop-blur-[2px]">
            <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors font-heading leading-snug line-clamp-2">
              {title}
            </h3>

            <div className="text-xs text-slate-300 flex flex-col gap-1.5 font-medium">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>
                  {slug === 'joy-of-giving'
                    ? '28 Sep – 01 Oct 2026'
                    : isCurrentTenure
                    ? 'Dates To Be Announced'
                    : startDate
                    ? new Date(startDate).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : 'Dates TBA'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                <span className="truncate">{venue || 'ICT Campus, Mumbai'}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/10 mt-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                {isTeamEvent && (
                  <span className="inline-flex items-center gap-1 bg-slate-800/80 px-2 py-0.5 rounded text-[11px] text-slate-300">
                    <Users className="w-3 h-3 text-slate-400" /> Team Event
                  </span>
                )}
                {!isCurrentTenure && (
                  <span className="text-[10px] font-mono text-slate-400 uppercase">
                    Past Edition
                  </span>
                )}
              </div>

              <div className="text-right">
                <span className="text-xs sm:text-sm font-bold text-white font-mono">
                  {!isCurrentTenure
                    ? 'ARCHIVED'
                    : Number(registrationFee) === 0
                    ? 'FREE ENTRY'
                    : formatCurrency(Number(registrationFee))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
