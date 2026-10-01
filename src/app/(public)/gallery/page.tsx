import { Metadata } from 'next';
import { GalleryClient } from '@/features/gallery/components/GalleryClient';

export const metadata: Metadata = {
  title: 'Gallery & 3D Photographic Archives | MANZAR 21.0 (ICT Mumbai)',
  description:
    'Experience the raw energy, unforgettable concerts, theatrical triumphs, and impactful Awaaz drives through authentic 3D visual archives of MANZAR at ICT Mumbai.',
};

export const revalidate = 60;

export default function GalleryPage() {
  return (
    <main className="min-h-screen h-screen w-full bg-black overflow-hidden relative selection:bg-amber-400 selection:text-black">
      <GalleryClient />
    </main>
  );
}
