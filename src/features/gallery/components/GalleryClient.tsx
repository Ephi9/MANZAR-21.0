'use client';

import React, { useMemo } from 'react';
import { GALLERY_ITEMS } from '../data';
import InfiniteGallery from '@/components/ui/3d-gallery-photography';

export function GalleryClient() {
  // Pass all 33 authentic gallery archive images directly to the infinite 3D canvas
  const gallery3dImages = useMemo(() => {
    return GALLERY_ITEMS.map((item) => ({
      src: item.src,
      alt: item.title,
    }));
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden bg-black select-none touch-none">
      {/* 100% Pure Full-Bleed 3D Infinite Photo Scroll Gallery (Zero Text / Zero Overlays) */}
      <InfiniteGallery
        images={gallery3dImages}
        speed={1.2}
        className="w-full h-full overflow-hidden"
      />
    </div>
  );
}
