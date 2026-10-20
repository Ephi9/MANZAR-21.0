'use client';

import React from 'react';
import { WorksWheel, type WorksWheelItem } from '@/components/ui/works-wheel';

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
