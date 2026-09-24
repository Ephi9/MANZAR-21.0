'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
} from 'lucide-react';

type FilterCategory = 'all' | 'events' | 'ehsaas' | 'awaaz' | 'camp';

export function GalleryClient() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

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
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-14">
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
              className={`inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-105'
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

      {/* Gallery Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
      >
        <AnimatePresence>
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
              onClick={() => setSelectedPhotoIndex(idx)}
              className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden cursor-pointer bg-zinc-900/60 border border-zinc-800/70 hover:border-indigo-500/50 shadow-xl transition-all hover:shadow-indigo-500/20 hover:-translate-y-1"
            >
              {/* Photo Image */}
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Gradient Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Category Pill Tag */}
              <div className="absolute top-3 left-3 z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-black/60 backdrop-blur-md border border-white/10 text-zinc-300">
                  {item.categoryLabel}
                </span>
              </div>

              {/* Expand Icon */}
              <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-0 inset-x-0 p-4 z-10 flex flex-col justify-end">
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
      </motion.div>

      {/* Lightbox Fullscreen Modal */}
      <AnimatePresence>
        {selectedItem && selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-3 sm:p-6"
            onClick={handleClose}
          >
            {/* Modal Container */}
            <div
              className="relative max-w-6xl w-full max-h-[92vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute -top-12 sm:top-2 right-2 sm:right-4 z-50 p-2.5 rounded-full bg-zinc-900/80 border border-zinc-700/60 text-white hover:bg-zinc-800 transition-colors"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-zinc-900/80 border border-zinc-700/60 text-white hover:bg-zinc-800 hover:scale-110 transition-all shadow-xl"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-zinc-900/80 border border-zinc-700/60 text-white hover:bg-zinc-800 hover:scale-110 transition-all shadow-xl"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Main Image View */}
              <div className="relative w-full max-h-[72vh] flex items-center justify-center overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl select-none"
                />
              </div>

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
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">{selectedItem.title}</h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">{selectedItem.description}</p>
                </div>

                <a
                  href={selectedItem.src}
                  download
                  target="_blank"
                  rel="noreferrer"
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
