'use client';

import React from 'react';
import { CircularGallery, type GalleryItem } from '@/components/ui/circular-gallery';

const galleryData: GalleryItem[] = [
  {
    common: 'Star Concerts & Pronites',
    binomial: 'Live Music & Arena',
    photo: {
      url: '/images/ict-mumbai-concert.jpg',
      text: 'ICT Mumbai main concert arena with stage lights and crowd',
      pos: '50% 40%',
      by: 'MANZAR Media',
    },
  },
  {
    common: 'Camp Night Under Stars',
    binomial: 'Camp & Workshops',
    photo: {
      url: '/images/camp-night.jpg',
      text: 'Students gathered under the night sky during camp activities',
      pos: '50% 50%',
      by: 'MANZAR Media',
    },
  },
  {
    common: 'Joy of Giving Drive',
    binomial: 'Awaaz CSR Outreach',
    photo: {
      url: '/images/joy-of-giving.jpg',
      text: 'Joy of Giving community outreach event with volunteers',
      pos: '50% 50%',
      by: 'MANZAR Media',
    },
  },
  {
    common: 'Mangrove Eco-Restoration',
    binomial: 'Awaaz CSR & Cleanups',
    photo: {
      url: '/images/gallery/awaaz/mangrove-cleanup.jpg',
      text: 'Volunteers restoring mangrove habitats along the coastline',
      pos: '50% 50%',
      by: 'MANZAR Media',
    },
  },
  {
    common: 'Coastal Beach Cleanup',
    binomial: 'Marine Conservation',
    photo: {
      url: '/images/gallery/awaaz/beach-cleanup.jpg',
      text: 'Student volunteers cleaning coastal beach with bags',
      pos: '50% 50%',
      by: 'MANZAR Media',
    },
  },
  {
    common: 'Performing Arts Masterclass',
    binomial: 'Camp & Rehearsals',
    photo: {
      url: '/images/gallery/camp/camp-masterclass.jpg',
      text: 'Performing arts workshop session during festival camp',
      pos: '50% 50%',
      by: 'MANZAR Media',
    },
  },
  {
    common: 'Midnight Stage Setup',
    binomial: 'Festival Production',
    photo: {
      url: '/images/gallery/camp/camp-midnight-hustle.jpg',
      text: 'Crew members setting up the stage late at night',
      pos: '50% 50%',
      by: 'MANZAR Media',
    },
  },
  {
    common: 'Main Event Spectacle',
    binomial: 'MANZAR Flagship',
    photo: {
      url: '/images/gallery/events/manzar-main-event.jpg',
      text: 'The flagship MANZAR main event with a packed audience',
      pos: '50% 35%',
      by: 'MANZAR Media',
    },
  },
  {
    common: 'Headline Performance',
    binomial: 'Live Concerts',
    photo: {
      url: '/images/gallery/events/headline-act.jpg',
      text: 'Headline artist performing live on the MANZAR main stage',
      pos: '50% 40%',
      by: 'MANZAR Media',
    },
  },
  {
    common: 'Ehsaas Theatre Climax',
    binomial: 'Drama & Performing Arts',
    photo: {
      url: '/images/gallery/events/ehsaas-stage-climax.jpg',
      text: 'Dramatic climax moment during the Ehsaas theatre competition',
      pos: '50% 50%',
      by: 'MANZAR Media',
    },
  },
];

export function GalleryClient() {
  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden select-none">
      {/* Scrollable height container — drives the gallery rotation */}
      <div className="w-full bg-black text-white" style={{ height: '500vh' }}>
        {/* Sticky viewport that holds the 3D carousel */}
        <div className="w-full h-screen sticky top-0 flex flex-col items-center justify-center overflow-hidden">
          {/* Center branding overlay */}
          <div className="text-center mb-8 absolute top-16 z-10 pointer-events-none px-4">
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.35em] text-amber-400/80 mb-3 block">
              ✦ MANZAR 21.0 Photographic Archives ✦
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight text-white/90 uppercase leading-none">
              Where Moments Become Memories
            </h1>
            <p className="mt-4 text-xs font-mono text-zinc-400 uppercase tracking-widest">
              Scroll to rotate the gallery
            </p>
          </div>

          {/* 3D Circular Gallery */}
          <div className="w-full h-full">
            <CircularGallery items={galleryData} />
          </div>
        </div>
      </div>
    </div>
  );
}
