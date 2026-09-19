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
  } = event;

  const spotsLeft = Math.max(0, capacity - soldCount);
  const isSoldOut = spotsLeft <= 0;

  return (
    <Link href={`/events/${slug}`} className="block group">
      <Card
        tilt={true}
        variant="glass"
        className="relative h-[420px] flex flex-col justify-end p-6 border-white/10 group-hover:border-indigo-500/50 transition-colors"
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
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
          {category && (
            <span
              className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md shadow-lg"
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

          <span
            className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
              isSoldOut
                ? 'bg-red-500/20 text-red-400 border-red-500/30'
                : status === 'PUBLISHED'
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
            }`}
          >
            {isSoldOut ? 'Sold Out' : status === 'PUBLISHED' ? 'Open' : status}
          </span>
        </div>

        {/* Content Info */}
        <div className="relative z-10 flex flex-col gap-2.5">
          <h3 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors font-heading leading-tight line-clamp-2">
            {title}
          </h3>

          <div className="text-xs text-slate-300 flex flex-col gap-1.5 font-medium">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
              <span>{startDate ? new Date(startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Date TBA'}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-pink-400" />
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
            </div>

            <div className="text-right">
              <span className="text-sm font-bold text-white font-mono">
                {Number(registrationFee) === 0 ? 'FREE' : formatCurrency(Number(registrationFee))}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
