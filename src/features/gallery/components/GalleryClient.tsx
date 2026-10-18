'use client';

import React from 'react';
import { CircularGallery, type GalleryItem } from '@/components/ui/circular-gallery';

const galleryData: GalleryItem[] = [
  {
    title: 'Star Concerts & Pronites',
    subtitle: 'Live Music & Arena',
    photo: {
      url: '/images/gallery/events/live-performer-energy.jpg',
      text: 'ICT Mumbai main concert arena with live headline artist and crowd',
      aspectRatio: 1.333,
      pos: '50% 35%',
    },
  },
  {
    title: 'Camp Night Under Stars',
    subtitle: 'Camp & Creative Workshops',
    photo: {
      url: '/images/gallery/camp/camp-creative-prep.jpg',
      text: 'Students and organizers collaborating during festival preparation camp',
      aspectRatio: 1.333,
      pos: '50% 50%',
    },
  },
  {
    title: 'Joy of Giving Drive',
    subtitle: 'Awaaz CSR Outreach',
    photo: {
      url: '/images/gallery/awaaz/joy-of-giving.jpg',
      text: 'Joy of Giving community outreach donation drive with volunteers',
      aspectRatio: 1.778,
      pos: '50% 50%',
    },
  },
  {
    title: 'Mangrove Eco-Restoration',
    subtitle: 'Awaaz CSR & Cleanups',
    photo: {
      url: '/images/gallery/awaaz/mangrove-cleanup.jpg',
      text: 'Volunteers restoring mangrove habitats along the coastline',
      aspectRatio: 1.778,
      pos: '50% 50%',
    },
  },
  {
    title: 'Coastal Beach Cleanup',
    subtitle: 'Marine Conservation',
    photo: {
      url: '/images/gallery/awaaz/beach-cleanup.jpg',
      text: 'Student volunteers cleaning coastal beach with bags',
      aspectRatio: 1.775,
      pos: '50% 50%',
    },
  },
  {
    title: 'Performing Arts Masterclass',
    subtitle: 'Camp & Rehearsals',
    photo: {
      url: '/images/gallery/camp/camp-team-spirit.jpg',
      text: 'Performing arts workshop and rehearsal session during festival camp',
      aspectRatio: 0.75,
      pos: '50% 50%',
    },
  },
  {
    title: 'Midnight Stage Setup',
    subtitle: 'Festival Production',
    photo: {
      url: '/images/gallery/camp/camp-midnight-hustle.jpg',
      text: 'Production crew setting up the main stage illumination late at night',
      aspectRatio: 0.753,
      pos: '50% 50%',
    },
  },
  {
    title: 'Main Event Spectacle',
    subtitle: 'MANZAR Flagship Arena',
    photo: {
      url: '/images/gallery/events/manzar-main-event.jpg',
      text: 'The flagship MANZAR main event with a packed audience',
      aspectRatio: 1.333,
      pos: '50% 35%',
    },
  },
  {
    title: 'Headline Performance',
    subtitle: 'Live Concerts',
    photo: {
      url: '/images/gallery/events/headline-act.jpg',
      text: 'Headline artist performing live on the MANZAR main stage',
      aspectRatio: 1.333,
      pos: '50% 40%',
    },
  },
  {
    title: 'Ehsaas Theatre Showcase',
    subtitle: 'Drama & Performing Arts',
    photo: {
      url: '/images/gallery/events/ehsaas-ensemble-clash.jpg',
      text: 'High-energy theatrical drama moment during the Ehsaas competition',
      aspectRatio: 0.75,
      pos: '50% 40%',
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
