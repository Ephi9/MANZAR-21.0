'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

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
    coverImage,
    isCurrentTenure,
  } = event;

  // Format clean brochure description for the card preview
  const cleanDescription = description
    ? description
        .replace(/^[🪩✨🩸🌱🌊🎪🎨\s]+/u, '')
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
        className="relative h-[460px] border-zinc-800 group-hover:border-orange-500 transition-all duration-500 overflow-hidden"
      >
        {/* Background Image Layer */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
          style={{
            backgroundImage: coverImage
              ? `url(${coverImage})`
              : 'linear-gradient(135deg, #27272a 0%, #09090b 100%)',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/80 to-black/35" />

        {/* Card Body with strict flex spacing */}
        <div className="relative z-10 flex flex-col justify-end h-full p-6">
          {/* Content Info */}
          <div className="flex flex-col gap-2.5 pt-4 bg-gradient-to-t from-black/95 via-black/85 to-transparent -mx-6 -mb-6 p-6 rounded-b-xl backdrop-blur-[4px]">
            {category && (
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-medium">
                {category.name}
              </span>
            )}
            <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-400 transition-colors font-heading leading-snug line-clamp-2">
              {title}
            </h3>

            {/* Authentic Brochure Excerpt / Description directly inside the Card */}
            {cleanDescription && (
              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-normal">
                {cleanDescription}
              </p>
            )}

            {/* Schedule Date */}
            {isCurrentTenure && (
              <div className="text-xs text-slate-400 flex items-center gap-2 font-mono">
                <Calendar className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span className="truncate">
                  {slug === 'joy-of-giving'
                    ? '28 Sept – 2 Oct 2026'
                    : slug === 'orientation-21'
                    ? '31st December 2026'
                    : (slug === 'manzar-main-event' || slug === 'manzar-night')
                    ? '8–12 Jan 2027'
                    : 'Dates To Be Announced (TBA)'}
                </span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
