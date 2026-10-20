import { Metadata } from 'next';
import { GalleryClient } from '@/features/gallery/components/GalleryClient';

export const metadata: Metadata = {
  title: 'Gallery | MANZAR 21.0',
  description:
    'Moments, concerts, theatrical performances, and community drives from MANZAR at ICT Mumbai.',
};

export const revalidate = 60;

export default function GalleryPage() {
  return (
    <main className="min-h-screen w-full bg-black relative selection:bg-amber-400 selection:text-black">
      <GalleryClient />
    </main>
  );
}
