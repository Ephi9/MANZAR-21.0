'use client';

import React, { useState, useMemo } from 'react';
import { GALLERY_ITEMS } from '../data';
import {
  DraggableCardBody,
  DraggableCardContainer,
} from '@/components/ui/draggable-card';
import InfiniteGallery from '@/components/ui/3d-gallery-photography';
import { cn } from '@/lib/utils';
import { Sparkles, Layers } from 'lucide-react';

interface DisplayCard {
  id: string;
  title: string;
  categoryLabel: string;
  src: string;
  edition: string;
  className: string;
}

export function GalleryClient() {
  const [viewMode, setViewMode] = useState<'cards' | '3d'>('cards');

  // Curated showcase cards positioned across the canvas
  const cards: DisplayCard[] = useMemo(() => [
    {
      id: 'concert-arena',
      title: 'Star Concerts & Pronites',
      categoryLabel: 'Live Music & Arena',
      src: '/images/ict-mumbai-concert.jpg',
      edition: '21.0 Showcase',
      className: 'absolute top-[8%] left-[12%] md:left-[16%] rotate-[-6deg]',
    },
    {
      id: 'camp-night',
      title: 'Camp Night Under Stars',
      categoryLabel: 'Camp & Workshops',
      src: '/images/camp-night.jpg',
      edition: '21.0 Official',
      className: 'absolute top-[6%] left-[42%] md:left-[45%] rotate-[7deg]',
    },
    {
      id: 'joy-of-giving',
      title: 'Joy of Giving Drive',
      categoryLabel: 'Awaaz CSR Outreach',
      src: '/images/joy-of-giving.jpg',
      edition: 'Official Initiative',
      className: 'absolute top-[12%] right-[10%] md:right-[15%] rotate-[-4deg]',
    },
    {
      id: 'mangrove-cleanup',
      title: 'Mangrove Eco-Restoration',
      categoryLabel: 'Awaaz CSR & Cleanups',
      src: '/images/gallery/awaaz/mangrove-cleanup.jpg',
      edition: '20.0 & 21.0',
      className: 'absolute top-[44%] left-[6%] md:left-[10%] rotate-[8deg]',
    },
    {
      id: 'beach-cleanup',
      title: 'Coastal Beach Cleanup',
      categoryLabel: 'Marine Conservation',
      src: '/images/gallery/awaaz/beach-cleanup.jpg',
      edition: '20.0 & 21.0',
      className: 'absolute top-[40%] right-[6%] md:right-[12%] rotate-[-7deg]',
    },
    {
      id: 'camp-masterclass',
      title: 'Performing Arts Masterclass',
      categoryLabel: 'Camp & Rehearsals',
      src: '/images/gallery/camp/camp-masterclass.jpg',
      edition: 'Cultural Workshops',
      className: 'absolute top-[72%] left-[14%] md:left-[22%] rotate-[-4deg]',
    },
    {
      id: 'camp-midnight-hustle',
      title: 'Midnight Stage Setup',
      categoryLabel: 'Festival Production',
      src: '/images/gallery/camp/camp-midnight-hustle.jpg',
      edition: 'Backstage Magic',
      className: 'absolute top-[70%] right-[12%] md:right-[20%] rotate-[6deg]',
    },
    {
      id: 'cleanup-volunteers',
      title: 'Green Squad Volunteers',
      categoryLabel: 'Youth Climate Action',
      src: '/images/gallery/awaaz/cleanup-volunteers.jpg',
      edition: 'Awaaz Movement',
      className: 'absolute top-[75%] left-[40%] md:left-[46%] rotate-[-2deg]',
    },
  ], []);

  // 3D Cylinder images for toggle
  const gallery3dImages = useMemo(() => {
    return GALLERY_ITEMS.map((item) => ({
      src: item.src,
      alt: item.title,
    }));
  }, []);

  return (
    <div className="relative w-full min-h-screen h-screen bg-black overflow-hidden select-none">
      {/* View Switcher Controls */}
      <div className="fixed top-20 right-6 z-50 flex items-center gap-1.5 p-1 rounded-full bg-zinc-950/80 border border-white/10 backdrop-blur-md shadow-2xl">
        <button
          onClick={() => setViewMode('cards')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer',
            viewMode === 'cards'
              ? 'bg-amber-400 text-black font-semibold shadow-[0_0_15px_rgba(245,158,11,0.3)]'
              : 'text-zinc-400 hover:text-white'
          )}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Cards</span>
        </button>
        <button
          onClick={() => setViewMode('3d')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer',
            viewMode === '3d'
              ? 'bg-amber-400 text-black font-semibold shadow-[0_0_15px_rgba(245,158,11,0.3)]'
              : 'text-zinc-400 hover:text-white'
          )}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>3D Cylinder</span>
        </button>
      </div>

      {viewMode === 'cards' ? (
        <DraggableCardContainer className="relative flex h-full min-h-screen w-full items-center justify-center overflow-hidden">
          {/* Ambient center branding typography */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-0">
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.35em] text-amber-400/80 mb-3">
              ✦ MANZAR 21.0 Photographic Archives ✦
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight text-white/[0.12] uppercase font-heading max-w-3xl select-none leading-none">
              Where Moments Become Memories
            </h1>
            <p className="mt-4 text-xs font-mono text-zinc-500 uppercase tracking-widest select-none">
              Drag, fling & explore cards across the canvas
            </p>
          </div>

          {/* Draggable Photographic Cards */}
          {cards.map((card) => (
            <DraggableCardBody
              key={card.id}
              className={cn(
                'rounded-2xl border border-white/10 bg-neutral-900/90 p-3.5 shadow-[0_25px_50px_rgba(0,0,0,0.85)] backdrop-blur-md cursor-grab active:cursor-grabbing w-72 sm:w-80 min-h-[22rem]',
                card.className
              )}
            >
              <div className="relative h-60 sm:h-64 w-full overflow-hidden rounded-xl bg-black/60 border border-white/5">
                <img
                  src={card.src}
                  alt={card.title}
                  className="pointer-events-none relative z-10 h-full w-full object-cover select-none"
                  loading="lazy"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-left">
                <div className="min-w-0 pr-2">
                  <h3 className="text-sm font-bold text-white tracking-tight truncate">
                    {card.title}
                  </h3>
                  <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mt-0.5 truncate">
                    {card.categoryLabel}
                  </p>
                </div>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-400/10 text-amber-300 border border-amber-400/20 shrink-0">
                  {card.edition}
                </span>
              </div>
            </DraggableCardBody>
          ))}
        </DraggableCardContainer>
      ) : (
        <div className="w-full h-full">
          <InfiniteGallery
            images={gallery3dImages}
            speed={1.2}
            className="w-full h-full overflow-hidden"
          />
        </div>
      )}
    </div>
  );
}
