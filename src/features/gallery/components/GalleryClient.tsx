'use client';

import React from 'react';
import { HelicalGallery, type GalleryItem } from '@/components/ui/helical-gallery';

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
  {
    title: 'Packed Auditorium Arena',
    subtitle: 'Electrifying Atmosphere',
    photo: {
      url: '/images/gallery/events/auditorium-packed.jpg',
      text: 'Packed auditorium arena filled with students and cheering delegates',
      aspectRatio: 1.333,
      pos: '50% 50%',
    },
  },
  {
    title: 'Acoustic Rhythm & Jams',
    subtitle: 'Unplugged Arena',
    photo: {
      url: '/images/gallery/events/acoustic-rhythm.jpg',
      text: 'Acoustic musical jam session with live guitarists and vocalists',
      aspectRatio: 1.333,
      pos: '50% 40%',
    },
  },
  {
    title: 'Euphoric Crowd Surge',
    subtitle: 'Festival Passion',
    photo: {
      url: '/images/gallery/events/crowd-surge.jpg',
      text: 'Massive crowd singing along at the main festival stage',
      aspectRatio: 1.333,
      pos: '50% 40%',
    },
  },
  {
    title: 'Curtain Call Ovation',
    subtitle: 'Stage Tributes',
    photo: {
      url: '/images/gallery/events/curtain-call.jpg',
      text: 'Cast and crew bowing during a standing ovation curtain call',
      aspectRatio: 1.333,
      pos: '50% 50%',
    },
  },
  {
    title: 'Intense Dramatic Monologue',
    subtitle: 'Ehsaas Acting Cup',
    photo: {
      url: '/images/gallery/events/ehsaas-dramatic-monologue.jpg',
      text: 'Solo actor delivering a powerful emotional monologue on stage',
      aspectRatio: 0.75,
      pos: '50% 35%',
    },
  },
  {
    title: 'Acrobatic Stage Theatrics',
    subtitle: 'Physical Drama',
    photo: {
      url: '/images/gallery/events/ehsaas-acrobatic-theatre.jpg',
      text: 'Dynamic stage choreography with theatrical stunts and expression',
      aspectRatio: 0.75,
      pos: '50% 45%',
    },
  },
  {
    title: 'Campus Festival Buzz',
    subtitle: 'Matunga Arena Vibe',
    photo: {
      url: '/images/gallery/camp/camp-campus-buzz.jpg',
      text: 'Vibrant campus atmosphere with banners, stalls, and students',
      aspectRatio: 1.333,
      pos: '50% 50%',
    },
  },
  {
    title: 'Creative Masterclass in Action',
    subtitle: 'Camp Workshop Series',
    photo: {
      url: '/images/gallery/camp/camp-masterclass.jpg',
      text: 'Guest mentors teaching choreography and theatre art to delegates',
      aspectRatio: 1.333,
      pos: '50% 50%',
    },
  },
  {
    title: 'Night Camp Atmosphere',
    subtitle: 'Festival Countdown',
    photo: {
      url: '/images/gallery/camp/camp-night-vibes.jpg',
      text: 'Night-time festival grounds lit up with fairy lights and student hubs',
      aspectRatio: 1.333,
      pos: '50% 50%',
    },
  },
  {
    title: 'Grand Stage Illumination',
    subtitle: 'Visual Light Symphony',
    photo: {
      url: '/images/gallery/events/stage-illumination.jpg',
      text: 'Strobe and beam lighting design lighting up the night sky',
      aspectRatio: 1.333,
      pos: '50% 45%',
    },
  },
  {
    title: 'Soundcheck Precision',
    subtitle: 'Backstage Audio Prep',
    photo: {
      url: '/images/gallery/events/soundcheck-tuning.jpg',
      text: 'Musicians fine-tuning guitar acoustics and soundboard levels',
      aspectRatio: 1.333,
      pos: '50% 50%',
    },
  },
  {
    title: 'Healthcare Donation Drive',
    subtitle: 'Awaaz Social Impact',
    photo: {
      url: '/images/gallery/awaaz/blood-stem-cell-donation.jpg',
      text: 'Doctors and volunteers organizing a lifesaving stem cell donation drive',
      aspectRatio: 1.778,
      pos: '50% 50%',
    },
  },
  {
    title: 'Volunteer Solidarity',
    subtitle: 'Community Impact',
    photo: {
      url: '/images/gallery/awaaz/cleanup-volunteers.jpg',
      text: 'Awaaz volunteer team standing together in unity after a day of community service',
      aspectRatio: 1.778,
      pos: '50% 50%',
    },
  },
  {
    title: 'Evening Creative Workshop',
    subtitle: 'Collaborative Artistry',
    photo: {
      url: '/images/gallery/camp/camp-workshop-evening.jpg',
      text: 'Students working together on festival art installations and decor',
      aspectRatio: 1.333,
      pos: '50% 50%',
    },
  },
];

export function GalleryClient() {
  return (
    <div className="relative w-full h-[100dvh] bg-black overflow-hidden select-none flex flex-col items-center justify-between pt-16 sm:pt-20 pb-2">
      {/* Subtle atmospheric ambient glow in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-500/[0.04] blur-[150px] rounded-full pointer-events-none" />
      <HelicalGallery items={galleryData} />
    </div>
  );
}

export default GalleryClient;
