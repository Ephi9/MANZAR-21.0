'use client';

import React from 'react';
import { WorksWheel, type WorksWheelItem } from '@/components/ui/works-wheel';

const GALLERY_ITEMS: WorksWheelItem[] = [
  {
    title: 'Star Concerts & Pronites',
    image: '/images/gallery/events/live-performer-energy.jpg',
    href: '/events#pronites',
  },
  {
    title: 'Camp Night Under Stars',
    image: '/images/gallery/camp/camp-creative-prep.jpg',
    href: '/events#camp',
  },
  {
    title: 'Joy of Giving Drive',
    image: '/images/gallery/awaaz/joy-of-giving.jpg',
    href: '/events#awaaz',
  },
  {
    title: 'Mangrove Eco-Restoration',
    image: '/images/gallery/awaaz/mangrove-cleanup.jpg',
    href: '/events#csr',
  },
  {
    title: 'Ehsaas Theatre Showcase',
    image: '/images/gallery/events/ehsaas-ensemble-clash.jpg',
    href: '/events#theatre',
  },
  {
    title: 'Headline Performance',
    image: '/images/gallery/events/headline-act.jpg',
    href: '/events#headline',
  },
  {
    title: 'Euphoric Crowd Surge',
    image: '/images/gallery/events/crowd-surge.jpg',
    href: '/events#arena',
  },
  {
    title: 'Acoustic Rhythm & Jams',
    image: '/images/gallery/events/acoustic-rhythm.jpg',
    href: '/events#unplugged',
  },
  {
    title: 'Midnight Stage Setup',
    image: '/images/gallery/camp/camp-midnight-hustle.jpg',
    href: '/events#production',
  },
  {
    title: 'Curtain Call Ovation',
    image: '/images/gallery/events/curtain-call.jpg',
    href: '/events#closing',
  },
  {
    title: 'Prismatic Arena Lights',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    href: '/events',
  },
  {
    title: 'Cosmic Celebration',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    href: '/events',
  },
];

export function GalleryClient() {
  return (
    <div className="relative w-full h-[100dvh] bg-black text-white overflow-hidden select-none flex flex-col justify-between">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] bg-amber-500/[0.05] blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-orange-600/[0.04] blur-[140px] rounded-full pointer-events-none" />

      {/* WorksWheel stage */}
      <div className="relative flex-1 w-full min-h-0 pt-16 sm:pt-20">
        <WorksWheel
          items={GALLERY_ITEMS}
          label="MANZAR '26"
          action="Explore"
          className="bg-transparent text-white"
        />
      </div>
    </div>
  );
}

export default GalleryClient;
