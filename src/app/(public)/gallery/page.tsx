import { Metadata } from 'next';
import { GalleryClient } from '@/features/gallery/components/GalleryClient';

export const metadata: Metadata = {
  title: 'Gallery | MANZAR 21.0',
  description:
    'Explore the original event, camp, and Awaaz photographs from MANZAR at ICT Mumbai.',
};

export const revalidate = 60;

export default function GalleryPage() {
  return (
    <div className="min-h-screen w-full bg-black relative pt-20 sm:pt-24">
      <GalleryClient />
    </div>
  );
}
