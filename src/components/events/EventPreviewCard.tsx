'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { EventStructuredRulebook } from '@/features/events/types';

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
    dateLabel?: string;
    feeLabel?: string;
    prizeLabel?: string;
    participationLabel?: string;
    isFeeTba?: boolean;
    isPrizeTba?: boolean;
    isScheduleTba?: boolean;
    rulebook?: EventStructuredRulebook;
  };
}

const EVENT_COVER_FALLBACKS: Record<string, string> = {
  'bandwars': 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80',
  'open-mic': 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80',
  'fashion-show': 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
  'street-dance-battle': 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80',
  'belladonna-pageant': 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1200&q=80',
  'dance-competition': 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80',
  'mingle-matrix': 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
  'instrumentals': 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200&q=80',
  'cine-maa': 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
  'e-clash': 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
  'orientation-21': 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
  'manzar-main-event': '/images/ict-mumbai-concert.jpg',
};

export function EventPreviewCard({ event }: EventProps) {
  const {
    title,
    slug,
    description,
    coverImage,
    rulebook,
  } = event;

  const cleanDescription = rulebook?.overviewParagraphs?.[0]
    ? rulebook.overviewParagraphs[0]
    : description
    ? description
        .replace(/^[🪩✨🩸🌱🌊🎪🎨\s]+/u, '')
        .replace(/^[A-Z0-9\s:×!]+(PRESENTS|INITIATIVE|CEREMONY|SPECTACLE)[^\n]*\n+/i, '')
        .split('\n')
        .filter((l) => l.trim() && !l.startsWith('📅') && !l.startsWith('⏰') && !l.startsWith('📍') && !l.startsWith('✨'))
        .join(' ')
        .trim() || description
    : '';

  const bgImage = coverImage || EVENT_COVER_FALLBACKS[slug] || '/images/gallery/events/live-performer-energy.jpg';

  return (
    <Link
      href={`/events/${slug}`}
      className="group relative h-95 sm:h-105 rounded-2xl transition-all duration-500 flex flex-col justify-between p-6 hover:-translate-y-1.5 cursor-pointer shadow-2xl"
    >
      {/* Warm White Breathing Border on Hover */}
      <div className="absolute inset-[-1.5px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0 rgb-breathing-border" />

      {/* Default Subtle Dark Border */}
      <div className="absolute inset-0 rounded-2xl border border-zinc-800/80 transition-opacity duration-300 group-hover:opacity-0 pointer-events-none z-20" />

      {/* Inner Clipped Surface Container */}
      <div className="absolute inset-[1.5px] rounded-[14.5px] overflow-hidden pointer-events-none z-0">
        {/* Background Image Layer with AVIF/WebP optimization */}
        <Image
          src={bgImage}
          alt={title}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Smooth Full-Bleed Dark Gradient Vignette */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-black/20 group-hover:from-black group-hover:via-black/60 transition-all duration-500" />

        {/* Warm White Specular Light Reflection Sweep on Hover */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-linear-to-r from-transparent via-[#FFF9F0]/15 to-transparent pointer-events-none z-10" />
      </div>

      {/* Top Right Action Icon */}
      <div className="relative z-10 flex items-center justify-end gap-2">
        <div className="w-8 h-8 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:border-[#F5EDE0]/70 group-hover:bg-white/15 transition-all duration-300 shrink-0">
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>

      {/* Bottom Content: Event Title, Description & Hover Reveal Action */}
      <div className="relative z-10 space-y-2 pt-4">
        <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-[#FFF8EC] transition-colors font-heading leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          {title}
        </h3>

        {cleanDescription && (
          <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
            {cleanDescription}
          </p>
        )}

        <div className="flex items-center gap-1.5 text-xs font-mono text-[#F5EDE0] group-hover:text-white font-semibold transform translate-y-1 opacity-85 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pt-1">
          <span>Explore &amp; Register</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
