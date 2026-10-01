'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { GALLERY_ITEMS, GalleryItem } from '../data';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles, LayoutGrid } from 'lucide-react';
import InfiniteGallery from '@/components/ui/3d-gallery-photography';

type FilterCategory = 'all' | 'events' | 'ehsaas' | 'awaaz' | 'camp';

export function GalleryClient() {
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [mobileCardIndex, setMobileCardIndex] = useState<number>(0);
  const [swipeDirection, setSwipeDirection] = useState<number>(0);
  const [displayCount, setDisplayCount] = useState<number>(16);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Screen size detection to avoid rendering duplicate DOM/images
  useEffect(() => {
    const updateSize = () => setIsMobile(window.innerWidth < 640);
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    return () => window.removeEventListener('resize', updateSize);
  }, []);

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

  // Reset mobile card index when filter changes
  useEffect(() => {
    setMobileCardIndex(0);
    setDisplayCount(16);
  }, [activeFilter]);

  // IntersectionObserver for lazy loading next batch (delayed to prevent mount freeze)
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    let observer: IntersectionObserver | null = null;
    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setDisplayCount((prev) => Math.min(prev + 16, filteredItems.length));
          }
        },
        { root: null, rootMargin: '200px', threshold: 0 }
      );
      observer.observe(sentinel);
    }, 150);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [filteredItems.length]);

  const safeMobileIndex = Math.min(mobileCardIndex, Math.max(0, filteredItems.length - 1));
  const currentMobileCard = filteredItems[safeMobileIndex] || filteredItems[0];
  const nextMobileCard =
    filteredItems.length > 1
      ? filteredItems[(safeMobileIndex + 1) % filteredItems.length]
      : null;

  const handleMobileSwipe = useCallback((direction: 'next' | 'prev') => {
    if (filteredItems.length <= 1) return;
    if (direction === 'next') {
      setSwipeDirection(1);
      setMobileCardIndex((prev) => (prev + 1) % filteredItems.length);
    } else {
      setSwipeDirection(-1);
      setMobileCardIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    }
  }, [filteredItems.length]);

  const selectedItem: GalleryItem | null =
    selectedPhotoIndex !== null && filteredItems[selectedPhotoIndex]
      ? filteredItems[selectedPhotoIndex]
      : null;

  const handleNext = useCallback(() => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) => (prev! + 1) % filteredItems.length);
  }, [selectedPhotoIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
  }, [selectedPhotoIndex, filteredItems.length]);

  const handleClose = useCallback(() => {
    setSelectedPhotoIndex(null);
  }, []);

  // Lock body scroll and pause smooth scroll when lightbox is open
  useEffect(() => {
    if (selectedPhotoIndex !== null) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const lenis = typeof window !== 'undefined' ? (window as any).__lenis : null;
      if (lenis) lenis.stop();

      return () => {
        document.body.style.overflow = originalOverflow;
        if (lenis) lenis.start();
      };
    }
  }, [selectedPhotoIndex]);

  // Defensive unmount cleanup on navigation away from page
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
      const lenis = typeof window !== 'undefined' ? (window as any).__lenis : null;
      if (lenis) lenis.start();
    };
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (selectedPhotoIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') handleClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhotoIndex, handleNext, handlePrev, handleClose]);

  const filters: { id: FilterCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Moments', count: GALLERY_ITEMS.length },
    {
      id: 'events',
      label: 'Manzar Arena & Stage',
      count: GALLERY_ITEMS.filter((i) => i.category === 'events' && !i.id.startsWith('ehsaas')).length,
    },
    {
      id: 'ehsaas',
      label: 'EHSAAS Drama',
      count: GALLERY_ITEMS.filter((i) => i.id.startsWith('ehsaas')).length,
    },
    {
      id: 'awaaz',
      label: 'Awaaz & Cleanups',
      count: GALLERY_ITEMS.filter((i) => i.category === 'awaaz').length,
    },
    {
      id: 'camp',
      label: 'CAMP & Creative Retreat',
      count: GALLERY_ITEMS.filter((i) => i.category === 'camp').length,
    },
  ];

  return (
    <div className="w-full">
      {/* Experience Mode Toggle & Category Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        {/* Experience Mode Toggle */}
        <div className="flex items-center gap-1.5 p-1 bg-zinc-950/90 border border-zinc-800 rounded-2xl backdrop-blur-md shadow-lg">
          <button
            onClick={() => setViewMode('3d')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all ${
              viewMode === '3d'
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-[0_0_15px_rgba(251,191,36,0.4)]'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>3D Infinite Cinema</span>
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all ${
              viewMode === 'grid'
                ? 'bg-white text-black shadow-md'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Archive Grid</span>
          </button>
        </div>

        {/* Category Filter Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider hidden sm:inline">
            Category:
          </span>
          <select
            value={activeFilter}
            onChange={(e) => {
              setActiveFilter(e.target.value as FilterCategory);
              setSelectedPhotoIndex(null);
            }}
            className="bg-zinc-900 border border-zinc-700/80 text-white rounded-xl px-4 py-2 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-lg cursor-pointer"
          >
            {filters.map((f) => (
              <option key={f.id} value={f.id} className="bg-zinc-900 text-white py-1">
                {f.label} ({f.count})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3D INFINITE GALLERY EXPERIENCE */}
      {viewMode === '3d' && (
        <div className="space-y-6 mb-12">
          <div className="relative w-full h-[520px] sm:h-[640px] md:h-[720px] rounded-3xl overflow-hidden border border-zinc-800/80 bg-zinc-950 shadow-[0_0_50px_rgba(0,0,0,0.85)]">
            <InfiniteGallery
              images={gallery3dImages}
              speed={1.2}
              zSpacing={3}
              visibleCount={Math.min(10, Math.max(4, gallery3dImages.length))}
              falloff={{ near: 0.8, far: 14 }}
              className="w-full h-full"
            />

            {/* Top HUD info */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase bg-black/70 border border-white/10 text-amber-400 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" /> 3D WebGL Cloth Canvas
              </span>
              <span className="text-[11px] font-mono text-zinc-400 bg-black/70 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                {gallery3dImages.length} Photographs
              </span>
            </div>

            {/* Bottom HUD Hint */}
            <div className="absolute bottom-5 left-4 right-4 flex justify-center pointer-events-none z-10">
              <div className="text-center font-mono uppercase text-[11px] font-semibold text-zinc-300 bg-black/75 border border-white/10 py-2.5 px-5 rounded-2xl backdrop-blur-md space-y-0.5 shadow-xl max-w-lg">
                <p className="text-amber-300 font-bold">Use scroll wheel, arrow keys, or drag to navigate in 3D</p>
                <p className="text-zinc-500 text-[10px]">Auto-play resumes after 3s • Hover on cards for wave dynamics</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setViewMode('grid')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/60 text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-md"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-amber-400" />
              <span>Switch to Detailed Photo Archive Grid &rarr;</span>
            </button>
          </div>
        </div>
      )}

      {/* MOBILE SWIPE DECK (Rendered in grid mode on mobile) */}
      {viewMode === 'grid' && (isMobile === true || isMobile === null) && currentMobileCard && (
        <div className="block sm:hidden w-full max-w-sm mx-auto px-2">
          {/* 3D Stacked Card Container */}
          <div className="relative h-[480px] w-full flex items-center justify-center">
            {/* Background Peek Card */}
            {nextMobileCard && (
              <div
                className="absolute inset-0 rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800/80 shadow-xl scale-[0.93] translate-y-3 opacity-40 pointer-events-none rotate-2 transition-transform duration-300"
                aria-hidden="true"
              >
                <Image
                  src={nextMobileCard.src}
                  alt={nextMobileCard.alt}
                  fill
                  sizes="384px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60" />
              </div>
            )}

            {/* Foreground Active Swipe Card */}
            <AnimatePresence mode="popLayout" custom={swipeDirection}>
              <motion.div
                key={currentMobileCard.id}
                custom={swipeDirection}
                variants={{
                  enter: (dir: number) => ({
                    x: dir > 0 ? 180 : dir < 0 ? -180 : 0,
                    opacity: 0,
                    scale: 0.94,
                    rotate: dir > 0 ? 6 : dir < 0 ? -6 : 0,
                  }),
                  center: {
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                    transition: { duration: 0.22, ease: 'easeOut' },
                  },
                  exit: (dir: number) => ({
                    x: dir > 0 ? -180 : 180,
                    opacity: 0,
                    scale: 0.94,
                    rotate: dir > 0 ? -6 : 6,
                    transition: { duration: 0.18, ease: 'easeIn' },
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                dragMomentum={false}
                style={{ willChange: 'transform' }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -40 || info.velocity.x < -200) {
                    handleMobileSwipe('next');
                  } else if (info.offset.x > 40 || info.velocity.x > 200) {
                    handleMobileSwipe('prev');
                  }
                }}
                onClick={() => setSelectedPhotoIndex(safeMobileIndex)}
                className="absolute inset-0 rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-xl cursor-grab active:cursor-grabbing touch-pan-y transform-gpu"
              >
                {/* Photo Image */}
                <Image
                  src={currentMobileCard.src}
                  alt={currentMobileCard.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 384px"
                  priority
                  className="object-cover select-none pointer-events-none"
                />

                {/* Subtle Bottom Gradient for hint readability */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

                {/* Bottom Card Expand Hint */}
                <div className="absolute bottom-0 inset-x-0 p-4 pointer-events-none flex items-center justify-between text-zinc-400 text-xs">
                  <span className="inline-flex items-center gap-1 font-medium text-amber-300">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Tap to view fullscreen
                  </span>
                  <span className="text-[11px] text-zinc-400 font-mono">
                    Swipe ⇄
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress bar intact */}
          <div className="mt-4 px-2">
            <div className="w-full bg-zinc-800/80 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-400 via-indigo-500 to-purple-500 h-full transition-all duration-300 rounded-full"
                style={{
                  width: `${((safeMobileIndex + 1) / (filteredItems.length || 1)) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* DESKTOP GRID VIEW (High-performance GPU-accelerated CSS Grid) */}
      {viewMode === 'grid' && (isMobile === false || isMobile === null) && (
        <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredItems.slice(0, displayCount).map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhotoIndex(idx)}
              data-cursor="View"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedPhotoIndex(idx);
                }
              }}
              className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden cursor-pointer bg-zinc-900/60 border border-zinc-800/70 hover:border-indigo-500/60 shadow-xl transition-all duration-300 hover:shadow-indigo-500/25 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transform-gpu will-change-transform"
            >
              {/* Photo Image via Next.js Image with responsive sizes & automatic optimization */}
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                priority={idx < 4}
                loading={idx < 4 ? 'eager' : 'lazy'}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none"
              />

              {/* Subtle hover vignette overlay */}
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors pointer-events-none" />

              {/* Category Pill Tag */}
              <div className="absolute top-3 left-3 z-10 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-black/60 backdrop-blur-md border border-white/10 text-zinc-300">
                  {item.categoryLabel}
                </span>
              </div>

              {/* Expand Icon */}
              <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}

          {/* Sentinel element for infinite scroll */}
          <div ref={sentinelRef} className="h-4 w-full col-span-full pointer-events-none" />
        </div>
      )}

      {/* Lightbox Fullscreen Modal with Touch Swipe Support */}
      <AnimatePresence>
        {selectedItem && selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            data-cursor="Close"
            className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/95 backdrop-blur-xl p-3 sm:p-6"
            onClick={handleClose}
          >
            {/* Modal Container */}
            <div
              className="relative max-w-6xl w-full max-h-[92vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
              data-cursor=""
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                data-cursor="Close"
                className="absolute -top-12 sm:top-2 right-2 sm:right-4 z-50 p-2.5 rounded-full bg-zinc-900/80 border border-zinc-700/60 text-white hover:bg-zinc-800 transition-colors"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev Button */}
              <button
                onClick={handlePrev}
                data-cursor="Prev"
                className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-zinc-900/80 border border-zinc-700/60 text-white hover:bg-zinc-800 hover:scale-110 transition-all shadow-xl"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                onClick={handleNext}
                data-cursor="Next"
                className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-zinc-900/80 border border-zinc-700/60 text-white hover:bg-zinc-800 hover:scale-110 transition-all shadow-xl"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Main Image View with Touch Drag Swipe */}
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                dragMomentum={false}
                style={{ willChange: 'transform' }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50 || info.velocity.x < -200) {
                    handleNext();
                  } else if (info.offset.x > 50 || info.velocity.x > 200) {
                    handlePrev();
                  }
                }}
                className="relative w-full h-[65vh] sm:h-[72vh] flex items-center justify-center overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950 touch-pan-y cursor-grab active:cursor-grabbing"
                data-cursor=""
              >
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-contain rounded-xl select-none pointer-events-none"
                />
              </motion.div>

              {/* Info Bar */}
              <div className="w-full mt-4 flex items-center justify-between gap-3 px-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {selectedItem.categoryLabel}
                  </span>
                  <span className="text-xs text-zinc-500 font-mono">
                    {selectedPhotoIndex + 1} of {filteredItems.length}
                  </span>
                  <span className="sm:hidden text-[11px] text-zinc-500 font-mono">
                    (Swipe ⇄)
                  </span>
                </div>

                <a
                  href={selectedItem.src}
                  download
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Open"
                  className="px-4 py-2 rounded-full text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-white transition-colors border border-zinc-700/50 inline-flex items-center gap-1.5 shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  View Full Resolution
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
