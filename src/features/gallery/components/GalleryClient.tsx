'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

  const [displayCount, setDisplayCount] = useState<number>(30);
  const containerRef = React.useRef<HTMLDivElement>(null);

// Infinite scroll effect will be applied after filteredItems definition
import { GALLERY_ITEMS, GalleryItem } from '../data';
import {
  LucideIcon,
  Sparkles,
  HeartHandshake,
  Palette,
  Layers,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Flame,
  LayoutGrid,
  GalleryHorizontal,
} from 'lucide-react';

type FilterCategory = 'all' | 'events' | 'ehsaas' | 'awaaz' | 'camp';

export function GalleryClient() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  // Mobile Swipe Cards state
  const [mobileView, setMobileView] = useState<'cards' | 'grid'>('cards');
  const [mobileCardIndex, setMobileCardIndex] = useState<number>(0);
  const [swipeDirection, setSwipeDirection] = useState<number>(0);

  // Filter items
  const filteredItems = React.useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    if (activeFilter === 'ehsaas') {
      return GALLERY_ITEMS.filter((item) => item.id.startsWith('ehsaas'));
    }
    if (activeFilter === 'events') {
      return GALLERY_ITEMS.filter((item) => item.category === 'events' && !item.id.startsWith('ehsaas'));
    }
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  // Reset mobile card index when filter changes
  useEffect(() => {
    setMobileCardIndex(0);
  }, [activeFilter]);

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

  const filters: { id: FilterCategory; label: string; icon: LucideIcon; count: number }[] = [
    { id: 'all', label: 'All Moments', icon: Layers, count: GALLERY_ITEMS.length },
    {
      id: 'events',
      label: 'Manzar Arena & Stage',
      icon: Sparkles,
      count: GALLERY_ITEMS.filter((i) => i.category === 'events' && !i.id.startsWith('ehsaas')).length,
    },
    {
      id: 'ehsaas',
      label: 'EHSAAS Drama',
      icon: Flame,
      count: GALLERY_ITEMS.filter((i) => i.id.startsWith('ehsaas')).length,
    },
    {
      id: 'awaaz',
      label: 'Awaaz & Cleanups',
      icon: HeartHandshake,
      count: GALLERY_ITEMS.filter((i) => i.category === 'awaaz').length,
    },
    {
      id: 'camp',
      label: 'CAMP & Creative Retreat',
      icon: Palette,
      count: GALLERY_ITEMS.filter((i) => i.category === 'camp').length,
    },
  ];

  return (
    <div className="w-full">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-12">
        {filters.map((f) => {
          const Icon = f.icon;
          const isActive = activeFilter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => {
                setActiveFilter(f.id);
                setSelectedPhotoIndex(null);
              }}
              data-cursor={`Filter ${f.label}`}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-zinc-900/80 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800/80'
              }`}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>{f.label}</span>
              <span
                className={`ml-1 text-[11px] px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile View Mode Switcher (Visible only on mobile screens) */}
      <div className="flex sm:hidden items-center justify-center mb-6">
        <div className="inline-flex p-1 bg-zinc-900/90 border border-zinc-800 rounded-full backdrop-blur-md shadow-lg">
          <button
            onClick={() => setMobileView('cards')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              mobileView === 'cards'
                ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-indigo-600 text-black shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <GalleryHorizontal className="w-3.5 h-3.5" />
            <span>Swipe Deck</span>
          </button>
          <button
            onClick={() => setMobileView('grid')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              mobileView === 'grid'
                ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-indigo-600 text-black shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* MOBILE SWIPE CARDS DECK (Only rendered on mobile when mobileView === 'cards') */}
      {mobileView === 'cards' && currentMobileCard && (
        <div className="block sm:hidden w-full max-w-sm mx-auto px-2">
          {/* 3D Stacked Card Container */}
          <div className="relative h-[480px] w-full flex items-center justify-center">
            {/* Background Peek Card */}
            {nextMobileCard && (
              <div
                className="absolute inset-0 rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800/80 shadow-2xl scale-[0.92] translate-y-3 opacity-40 pointer-events-none rotate-2 transition-transform duration-300"
                aria-hidden="true"
              >
                <img
                  src={nextMobileCard.src}
                  alt={nextMobileCard.alt}
                  className="w-full h-full object-cover"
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
                    transition: { duration: 0.3, ease: 'easeOut' },
                  },
                  exit: (dir: number) => ({
                    x: dir > 0 ? -180 : 180,
                    opacity: 0,
                    scale: 0.94,
                    rotate: dir > 0 ? -6 : 6,
                    transition: { duration: 0.25, ease: 'easeIn' },
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.65}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -45 || info.velocity.x < -250) {
                    handleMobileSwipe('next');
                  } else if (info.offset.x > 45 || info.velocity.x > 250) {
                    handleMobileSwipe('prev');
                  }
                }}
                onClick={() => setSelectedPhotoIndex(safeMobileIndex)}
                className="absolute inset-0 rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-800/90 shadow-2xl shadow-indigo-500/10 cursor-grab active:cursor-grabbing touch-pan-y"
              >
                {/* Photo Image */}
                <Image src={currentMobileCard.src} alt={currentMobileCard.alt} fill className="w-full h-full object-cover select-none pointer-events-none" />

                {/* Dark Gradient Overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/30 pointer-events-none" />

                {/* Top Badge Info */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] uppercase tracking-wider font-bold bg-black/70 backdrop-blur-md border border-white/15 text-indigo-300">
                    {currentMobileCard.categoryLabel}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-black/70 backdrop-blur-md border border-white/15 text-zinc-300">
                    {safeMobileIndex + 1} / {filteredItems.length}
                  </span>
                </div>

                {/* Bottom Card Details & Expand Hint */}
                <div className="absolute bottom-0 inset-x-0 p-5 pointer-events-none flex flex-col justify-end">
                  <h3 className="text-lg font-extrabold text-white line-clamp-1 leading-tight drop-shadow-md">
                    {currentMobileCard.title}
                  </h3>
                  <p className="text-xs text-zinc-300 line-clamp-2 mt-1 font-light leading-relaxed drop-shadow">
                    {currentMobileCard.description}
                  </p>

                  <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between text-zinc-400 text-xs">
                    <span className="inline-flex items-center gap-1 font-medium text-amber-300">
                      <Maximize2 className="w-3.5 h-3.5" />
                      Tap to view fullscreen
                    </span>
                    <span className="text-[11px] text-zinc-400 font-mono">
                      Swipe ⇄
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Swipe Card Bottom Navigation Controls */}
          <div className="mt-4 flex items-center justify-between gap-3 px-2">
            <button
              onClick={() => handleMobileSwipe('prev')}
              className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white active:scale-95 transition-all shadow-md"
              aria-label="Previous card"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Progress dots / bar */}
            <div className="flex-1 flex flex-col items-center gap-1.5">
              <div className="w-full bg-zinc-800/80 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-400 via-indigo-500 to-purple-500 h-full transition-all duration-300 rounded-full"
                  style={{
                    width: `${((safeMobileIndex + 1) / filteredItems.length) * 100}%`,
                  }}
                />
              </div>
              <span className="text-[11px] text-zinc-400 font-mono">
                {safeMobileIndex + 1} of {filteredItems.length} Moments
              </span>
            </div>

            <button
              onClick={() => handleMobileSwipe('next')}
              className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white active:scale-95 transition-all shadow-md"
              aria-label="Next card"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* GRID VIEW (Always shown on desktop `sm:grid`, and on mobile when mobileView === 'grid') */}
      <div ref={containerRef}
        className={`${
          mobileView === 'grid' ? 'grid' : 'hidden sm:grid'
        } grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6`}
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.slice(0, displayCount).map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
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
              className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden cursor-pointer bg-zinc-900/60 border border-zinc-800/70 hover:border-indigo-500/60 shadow-xl transition-[border-color,box-shadow] duration-300 hover:shadow-indigo-500/25 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              {/* Photo Image - Smooth zoom effect inside static card boundaries */}
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none"
              />

              {/* Gradient Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity pointer-events-none" />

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

              {/* Bottom Caption */}
              <div className="absolute bottom-0 inset-x-0 p-4 z-10 flex flex-col justify-end pointer-events-none">
                <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1 group-hover:text-indigo-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 line-clamp-2 mt-1 font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Fullscreen Modal with Touch Swipe Support */}
      <AnimatePresence>
        {selectedItem && selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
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
                dragElastic={0.65}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50 || info.velocity.x < -200) {
                    handleNext();
                  } else if (info.offset.x > 50 || info.velocity.x > 200) {
                    handlePrev();
                  }
                }}
                className="relative w-full max-h-[72vh] flex items-center justify-center overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950 touch-pan-y cursor-grab active:cursor-grabbing"
                data-cursor=""
              >
                <img
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl select-none pointer-events-none"
                />
              </motion.div>

              {/* Caption Bar */}
              <div className="w-full mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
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
                  <h2 className="text-lg sm:text-xl font-bold text-white">{selectedItem.title}</h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">{selectedItem.description}</p>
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
