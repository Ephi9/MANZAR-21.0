'use client';

import React from 'react';
import { CircularGallery, type GalleryItem } from '@/components/ui/circular-gallery';

const galleryData: GalleryItem[] = [
  {
    title: 'Star Concerts & Pronites',
    subtitle: 'Live Music & Arena',
    photo: {
      url: '/images/ict-mumbai-concert.jpg',
      text: 'ICT Mumbai main concert arena with stage lights and crowd',
      pos: '50% 40%',
    },
  },
  {
    title: 'Camp Night Under Stars',
    subtitle: 'Camp & Workshops',
    photo: {
      url: '/images/camp-night.jpg',
      text: 'Students gathered under the night sky during camp activities',
      pos: '50% 50%',
    },
  },
  {
    title: 'Joy of Giving Drive',
    subtitle: 'Awaaz CSR Outreach',
    photo: {
      url: '/images/joy-of-giving.jpg',
      text: 'Joy of Giving community outreach event with volunteers',
      pos: '50% 50%',
    },
  },
  {
    title: 'Mangrove Eco-Restoration',
    subtitle: 'Awaaz CSR & Cleanups',
    photo: {
      url: '/images/gallery/awaaz/mangrove-cleanup.jpg',
      text: 'Volunteers restoring mangrove habitats along the coastline',
      pos: '50% 50%',
    },
  },
  {
    title: 'Coastal Beach Cleanup',
    subtitle: 'Marine Conservation',
    photo: {
      url: '/images/gallery/awaaz/beach-cleanup.jpg',
      text: 'Student volunteers cleaning coastal beach with bags',
      pos: '50% 50%',
    },
  },
  {
    title: 'Performing Arts Masterclass',
    subtitle: 'Camp & Rehearsals',
    photo: {
      url: '/images/gallery/camp/camp-masterclass.jpg',
      text: 'Performing arts workshop session during festival camp',
      pos: '50% 50%',
    },
  },
  {
    title: 'Midnight Stage Setup',
    subtitle: 'Festival Production',
    photo: {
      url: '/images/gallery/camp/camp-midnight-hustle.jpg',
      text: 'Crew members setting up the stage late at night',
      pos: '50% 50%',
    },
  },
  {
    title: 'Main Event Spectacle',
    subtitle: 'MANZAR Flagship',
    photo: {
      url: '/images/gallery/events/manzar-main-event.jpg',
      text: 'The flagship MANZAR main event with a packed audience',
      pos: '50% 35%',
    },
  },
  {
    title: 'Headline Performance',
    subtitle: 'Live Concerts',
    photo: {
      url: '/images/gallery/events/headline-act.jpg',
      text: 'Headline artist performing live on the MANZAR main stage',
      pos: '50% 40%',
    },
  },
  {
    title: 'Ehsaas Theatre Climax',
    subtitle: 'Drama & Performing Arts',
    photo: {
      url: '/images/gallery/events/ehsaas-stage-climax.jpg',
      text: 'Dramatic climax moment during the Ehsaas theatre competition',
      pos: '50% 50%',
    },
  },
];

export function GalleryClient() {
  return (
    <div className="relative w-full h-[100dvh] bg-black overflow-hidden select-none flex flex-col items-center justify-between pt-16 sm:pt-20 pb-2">
      {/* Subtle atmospheric ambient glow in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amber-500/[0.04] blur-[140px] rounded-full pointer-events-none" />
      <CircularGallery items={galleryData} />
    </div>
  );
}
