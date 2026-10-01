'use client';

import React, { useState, useMemo } from 'react';
import { GALLERY_ITEMS } from '../data';
import InfiniteGallery from '@/components/ui/3d-gallery-photography';

type FilterCategory = 'all' | 'events' | 'ehsaas' | 'awaaz' | 'camp';

export function GalleryClient() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');

  // Filtered gallery items memoized for zero recalculation lag
  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    if (activeFilter === 'ehsaas') {
      return GALLERY_ITEMS.filter((item) => item.id.startsWith('ehsaas'));
    }
    if (activeFilter === 'events') {
      return GALLERY_ITEMS.filter((item) => item.category === 'events' && !item.id.startsWith('ehsaas'));
    }
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const gallery3dImages = useMemo(() => {
    return filteredItems.map((item) => ({
      src: item.src,
      alt: item.title,
    }));
  }, [filteredItems]);

  const filters: { id: FilterCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Moments', count: GALLERY_ITEMS.length },
    {
      id: 'events',
      label: 'Manzar Arena',
      count: GALLERY_ITEMS.filter((i) => i.category === 'events' && !i.id.startsWith('ehsaas')).length,
    },
    {
      id: 'ehsaas',
      label: 'EHSAAS Drama',
      count: GALLERY_ITEMS.filter((i) => i.id.startsWith('ehsaas')).length,
    },
    {
      id: 'awaaz',
      label: 'AWAAZ Cleanups',
      count: GALLERY_ITEMS.filter((i) => i.category === 'awaaz').length,
    },
    {
      id: 'camp',
      label: 'Manzar Camp',
      count: GALLERY_ITEMS.filter((i) => i.category === 'camp').length,
    },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black select-none">
      {/* 100% Full-Bleed 3D WebGL Cloth Canvas (No Card / No Borders) */}
      <InfiniteGallery
        key={activeFilter}
        images={gallery3dImages}
        speed={1.2}
        zSpacing={3}
        visibleCount={Math.min(12, Math.max(6, gallery3dImages.length))}
        falloff={{ near: 0.8, far: 14 }}
        className="h-screen w-full overflow-hidden"
      />

      {/* Floating Category Filter Pills (Minimal HUD) */}
      <div className="fixed top-18 sm:top-20 inset-x-0 z-20 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-4 pointer-events-auto">
        {filters.map((f) => {
          const isActive = activeFilter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase transition-all backdrop-blur-xl flex items-center gap-1.5 shadow-lg ${
                isActive
                  ? 'bg-amber-400 text-black shadow-[0_0_20px_rgba(251,191,36,0.6)] scale-105'
                  : 'bg-black/70 border border-white/20 text-zinc-300 hover:text-white hover:border-amber-400/50'
              }`}
            >
              <span>{f.label}</span>
              <span
                className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                  isActive ? 'bg-black/30 text-black' : 'bg-white/15 text-zinc-300'
                }`}
              >
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Centerpiece Title Overlay with mix-blend-exclusion */}
      <div className="h-screen inset-0 pointer-events-none fixed flex flex-col items-center justify-center text-center px-4 mix-blend-exclusion text-white z-10">
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] font-mono text-zinc-300 mb-2">
          MANZAR 21.0 Visual Archive
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight font-black uppercase">
          <span className="italic">MANZAR</span>
        </h1>
        <p className="text-xs sm:text-sm tracking-widest uppercase font-mono mt-3 text-zinc-300">
          Moments in Motion • 3D Infinite Gallery
        </p>
      </div>

      {/* Bottom Navigation Hint HUD */}
      <div className="text-center fixed bottom-6 sm:bottom-8 left-0 right-0 font-mono uppercase text-[11px] font-semibold text-zinc-300 z-10 pointer-events-none space-y-1">
        <p className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">Use mouse wheel, arrow keys, or touch to navigate</p>
        <p className="opacity-60 text-[10px] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          Auto-play resumes after 3 seconds of inactivity • Hover on images for cloth wave effect
        </p>
      </div>
    </div>
  );
}
