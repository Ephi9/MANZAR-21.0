'use client';

import React, { useState, useMemo } from 'react';
import { GALLERY_ITEMS } from '../data';
import { Sparkles, Camera } from 'lucide-react';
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
    <div className="w-full space-y-6">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
        {filters.map((f) => {
          const isActive = activeFilter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-[0_0_20px_rgba(251,191,36,0.4)] scale-105'
                  : 'bg-zinc-950/80 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 backdrop-blur-md'
              }`}
            >
              <span>{f.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-black/30 text-black' : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3D WebGL Cloth Canvas Gallery Section (Full Viewport Experience) */}
      <div className="relative w-full h-[65vh] sm:h-[72vh] md:h-[78vh] min-h-[520px] rounded-3xl overflow-hidden border border-zinc-800/90 bg-zinc-950 shadow-[0_0_60px_rgba(0,0,0,0.9)]">
        <InfiniteGallery
          key={activeFilter}
          images={gallery3dImages}
          speed={1.2}
          zSpacing={3}
          visibleCount={Math.min(12, Math.max(5, gallery3dImages.length))}
          falloff={{ near: 0.8, far: 14 }}
          className="w-full h-full"
        />

        {/* Top HUD info */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase bg-black/75 border border-white/15 text-amber-400 backdrop-blur-md shadow-lg">
            <Sparkles className="w-3.5 h-3.5" /> 3D WebGL Cloth Canvas
          </span>
          <span className="text-[11px] font-mono font-semibold text-zinc-300 bg-black/75 px-3.5 py-1.5 rounded-full border border-white/15 backdrop-blur-md shadow-lg">
            {gallery3dImages.length} Photographs
          </span>
        </div>

        {/* Bottom Navigation Hint HUD */}
        <div className="absolute bottom-5 left-4 right-4 flex justify-center pointer-events-none z-10">
          <div className="text-center font-mono uppercase text-[11px] font-semibold text-zinc-300 bg-black/80 border border-white/15 py-3 px-6 rounded-2xl backdrop-blur-md space-y-0.5 shadow-2xl max-w-lg">
            <p className="text-amber-300 font-bold tracking-wider">
              USE SCROLL WHEEL, ARROW KEYS, OR DRAG TO NAVIGATE IN 3D
            </p>
            <p className="text-zinc-400 text-[10px] tracking-tight">
              Auto-play resumes after 3s • Hover on cards for wave dynamics
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
