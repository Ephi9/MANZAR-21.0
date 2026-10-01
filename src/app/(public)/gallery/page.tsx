import { Metadata } from 'next';
import { GalleryClient } from '@/features/gallery/components/GalleryClient';

export const metadata: Metadata = {
  title: 'Gallery & Past Memories | MANZAR 21.0 (ICT Mumbai)',
  description:
    'Experience the raw energy, unforgettable concerts, theatrical triumphs, and impactful Awaaz drives through authentic visual archives of MANZAR at ICT Mumbai.',
};

export const revalidate = 60;

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 sm:pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase font-heading">
            MOMENTS IN <span className="bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">MOTION</span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mt-3">
            An infinite 3D journey through the raw energy, theatrical triumphs, and unforgettable memories of MANZAR at ICT Mumbai.
          </p>
        </div>

        {/* Interactive Gallery Component */}
        <GalleryClient />
      </div>
    </div>
  );
}
