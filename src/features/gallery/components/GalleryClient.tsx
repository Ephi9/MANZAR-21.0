'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { WorksWheel, type WorksWheelItem } from '@/components/ui/works-wheel';
import { Sparkles, LayoutGrid, Disc3, X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const GALLERY_DATA: [string, string, string][] = [
  ['Star Concerts & Pronites', '/images/gallery/events/live-performer-energy.jpg', '/events#pronites'],
  ['Camp Night Under Stars', '/images/gallery/camp/camp-creative-prep.jpg', '/events#camp'],
  ['Joy of Giving Drive', '/images/gallery/awaaz/joy-of-giving.jpg', '/events#awaaz'],
  ['Mangrove Eco-Restoration', '/images/gallery/awaaz/mangrove-cleanup.jpg', '/events#csr'],
  ['Ehsaas Theatre Showcase', '/images/gallery/events/ehsaas-ensemble-clash.jpg', '/events#theatre'],
  ['Headline Performance', '/images/gallery/events/headline-act.jpg', '/events#headline'],
  ['Euphoric Crowd Surge', '/images/gallery/events/crowd-surge.jpg', '/events#arena'],
  ['Acoustic Rhythm & Jams', '/images/gallery/events/acoustic-rhythm.jpg', '/events#unplugged'],
  ['Midnight Stage Setup', '/images/gallery/camp/camp-midnight-hustle.jpg', '/events#production'],
  ['Curtain Call Ovation', '/images/gallery/events/curtain-call.jpg', '/events#closing'],
  ['Prismatic Arena Lights', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80', '/events'],
  ['Cosmic Celebration', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80', '/events'],
];

const GALLERY_ITEMS: WorksWheelItem[] = GALLERY_DATA.map(([title, image, href]) => ({
  title,
  image,
  href,
}));

export function GalleryClient() {
  const [viewMode, setViewMode] = useState<'wheel' | 'grid'>('wheel');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft' && lightboxIndex !== null) {
        setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : GALLERY_ITEMS.length - 1));
      } else if (e.key === 'ArrowRight' && lightboxIndex !== null) {
        setLightboxIndex((prev) => (prev! < GALLERY_ITEMS.length - 1 ? prev! + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <div className="relative w-full min-h-[100dvh] bg-black text-white selection:bg-amber-400 selection:text-black flex flex-col justify-between">
      {/* Background ambient lighting */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] bg-amber-500/[0.04] blur-[160px] rounded-full pointer-events-none" />
      <div className="fixed top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-orange-600/[0.03] blur-[140px] rounded-full pointer-events-none" />

      {/* Top Controls Toolbar */}
      <div className="relative z-30 flex items-center justify-between px-4 sm:px-8 pt-20 sm:pt-24 pb-2 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-amber-400 uppercase bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-500/25">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="hidden xs:inline">MANZAR Festival Archives</span>
          <span className="xs:hidden">Gallery</span>
        </div>

        {/* View Switcher Pill */}
        <div className="flex items-center bg-zinc-950/80 border border-white/15 p-1 rounded-full backdrop-blur-md shadow-lg">
          <button
            type="button"
            onClick={() => setViewMode('wheel')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium transition-all ${
              viewMode === 'wheel'
                ? 'bg-amber-400 text-black shadow-md font-bold'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Disc3 className="w-3.5 h-3.5" />
            <span>3D Wheel</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium transition-all ${
              viewMode === 'grid'
                ? 'bg-amber-400 text-black shadow-md font-bold'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* Main Content: 3D Wheel OR Responsive Mobile Grid */}
      {viewMode === 'wheel' ? (
        <div className="relative flex-1 w-full min-h-[70vh] flex flex-col justify-center">
          <WorksWheel
            items={GALLERY_ITEMS}
            label="MANZAR '26"
            action="Explore"
            className="bg-transparent text-white"
          />
        </div>
      ) : (
        /* Mobile-Optimized Grid View */
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 flex-1">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 pb-16">
            {GALLERY_ITEMS.map((item, index) => (
              <div
                key={item.title}
                onClick={() => setLightboxIndex(index)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/60 transition-all duration-300 bg-zinc-950 cursor-pointer shadow-md hover:shadow-amber-500/10 hover:-translate-y-1"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-2.5 sm:p-3 flex flex-col">
                  <span className="text-[11px] sm:text-xs font-heading font-bold text-white line-clamp-1 drop-shadow-md">
                    {item.title}
                  </span>
                  <span className="text-[10px] font-mono text-amber-400 flex items-center gap-1 mt-0.5 opacity-90">
                    Tap to view
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Preview Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-8 animate-fadeIn"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Modal Top Bar */}
          <div
            className="w-full max-w-5xl flex items-center justify-between z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-400">
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(GALLERY_ITEMS.length).padStart(2, '0')}
              </span>
              <h3 className="text-sm sm:text-lg font-heading font-black text-white line-clamp-1">
                {GALLERY_ITEMS[lightboxIndex].title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Main Image & Navigation */}
          <div
            className="relative w-full max-w-4xl h-[65vh] sm:h-[72vh] my-auto flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={GALLERY_ITEMS[lightboxIndex].image}
              alt={GALLERY_ITEMS[lightboxIndex].title}
              fill
              priority
              className="object-contain drop-shadow-2xl rounded-xl"
            />

            {/* Prev / Next Buttons */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : GALLERY_ITEMS.length - 1));
              }}
              className="absolute left-2 sm:-left-12 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/70 hover:bg-zinc-800 text-white border border-white/20 transition-all backdrop-blur-md active:scale-95"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev! < GALLERY_ITEMS.length - 1 ? prev! + 1 : 0));
              }}
              className="absolute right-2 sm:-right-12 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/70 hover:bg-zinc-800 text-white border border-white/20 transition-all backdrop-blur-md active:scale-95"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Footer Link */}
          <div
            className="w-full max-w-md flex items-center justify-center gap-3 z-10 pb-2"
            onClick={(e) => e.stopPropagation()}
          >
            {GALLERY_ITEMS[lightboxIndex].href && (
              <Link
                href={GALLERY_ITEMS[lightboxIndex].href!}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-heading font-black text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95"
              >
                <span>Explore Initiative</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default GalleryClient;
