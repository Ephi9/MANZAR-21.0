import { Metadata } from 'next';
import { GalleryClient } from '@/features/gallery/components/GalleryClient';
import { Camera } from 'lucide-react';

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
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-950/40 text-xs font-semibold uppercase tracking-widest text-indigo-300 mb-4 backdrop-blur-md">
            <Camera className="w-3.5 h-3.5 text-indigo-400" />
            Visual Archives & Memories
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter uppercase">
            MOMENTS IN <span className="bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">MOTION</span>
          </h1>


        </div>

        {/* Interactive Gallery Component */}
        <GalleryClient />
      </div>
    </div>
  );
}
