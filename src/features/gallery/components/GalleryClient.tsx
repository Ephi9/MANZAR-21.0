'use client';

import InteractiveImageBentoGallery, { type ImageItem } from '@/components/ui/bento-gallery';

const PHOTOS: [string, string][] = [
  ['Manzar Night', '/images/ict-mumbai-concert.jpg'],
  ['Taking the Stage', '/images/gallery/events/headline-act.jpg'],
  ['The MANZAR Family', '/images/gallery/events/crowd-surge.jpg'],
  ['In the Spotlight', '/images/gallery/events/stage-spotlight-solo.jpg'],
  ['A Voice on Stage', '/images/gallery/events/ehsaas-stage-climax.jpg'],
  ['Awaaz in Action', '/images/gallery/awaaz/cleanup-volunteers.jpg'],
  ['Acoustic Rhythm', '/images/gallery/events/acoustic-rhythm.jpg'],
  ['A Full House', '/images/gallery/events/auditorium-packed.jpg'],
  ['Backstage Moments', '/images/gallery/events/backstage-candid.jpg'],
  ['Curtain Call', '/images/gallery/events/curtain-call.jpg'],
  ['Ehsaas — Acrobatic Theatre', '/images/gallery/events/ehsaas-acrobatic-theatre.jpg'],
  ['Ehsaas — Applause', '/images/gallery/events/ehsaas-applause.jpg'],
  ['Ehsaas — Dramatic Monologue', '/images/gallery/events/ehsaas-dramatic-monologue.jpg'],
  ['Ehsaas — Ensemble', '/images/gallery/events/ehsaas-ensemble-clash.jpg'],
  ['Ehsaas — Mime', '/images/gallery/events/ehsaas-mime-expression.jpg'],
  ['Ehsaas — In the Spotlight', '/images/gallery/events/ehsaas-spotlight-cue.jpg'],
  ['Ehsaas — Street Play', '/images/gallery/events/ehsaas-street-play.jpg'],
  ['Live Performance', '/images/gallery/events/live-performer-energy.jpg'],
  ['The Main Event', '/images/gallery/events/manzar-main-event.jpg'],
  ['Orientation', '/images/gallery/events/orientation-intro.jpg'],
  ['Soundcheck', '/images/gallery/events/soundcheck-tuning.jpg'],
  ['Stage Lights', '/images/gallery/events/stage-illumination.jpg'],
  ['Warming Up', '/images/gallery/events/warmup-session.jpg'],
  ['Campus Buzz', '/images/gallery/camp/camp-campus-buzz.jpg'],
  ['Creative Preparations', '/images/gallery/camp/camp-creative-prep.jpg'],
  ['Camp Masterclass', '/images/gallery/camp/camp-masterclass.jpg'],
  ['The Midnight Hustle', '/images/gallery/camp/camp-midnight-hustle.jpg'],
  ['Camp Nights', '/images/gallery/camp/camp-night-vibes.jpg'],
  ['Team Spirit', '/images/gallery/camp/camp-team-spirit.jpg'],
  ['An Evening at Camp', '/images/gallery/camp/camp-workshop-evening.jpg'],
  ['Beach Cleanup', '/images/gallery/awaaz/beach-cleanup.jpg'],
  ['Blood and Stem Cell Donation', '/images/gallery/awaaz/blood-stem-cell-donation.jpg'],
  ['Joy of Giving', '/images/gallery/awaaz/joy-of-giving.jpg'],
  ['Mangrove Cleanup', '/images/gallery/awaaz/mangrove-cleanup.jpg'],
];

const SPANS = ['md:col-span-2 md:row-span-2', '', '', 'md:row-span-2', '', 'md:col-span-2'];
const IMAGE_ITEMS: ImageItem[] = PHOTOS.map(([title, url], index) => ({
  id: url,
  title,
  desc: 'From the MANZAR photo archive, ICT Mumbai.',
  url,
  span: SPANS[index % SPANS.length],
}));

export function GalleryClient() {
  return <InteractiveImageBentoGallery imageItems={IMAGE_ITEMS} title="Curated Moments" />;
}

export default GalleryClient;
