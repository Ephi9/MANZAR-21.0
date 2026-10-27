'use client';

import * as React from 'react';
import ClothingRailHero from '@/components/ui/product-rail-gallery';
import { RAIL_DEMO_ITEMS } from '@/components/ui/product-rail-demo';

export function MerchClient() {
  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden bg-black text-white pt-16 pb-4 sm:pt-20 sm:pb-6">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center flex-1">
        <ClothingRailHero
          items={RAIL_DEMO_ITEMS}
          hanger="wood"
          caption="Brush along the rail, slide a hanger, lift a piece to see the back."
          autoplay={true}
          action={
            <button
              type="button"
              className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black shadow-lg shadow-white/10 outline-none transition-all hover:bg-neutral-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Shop the edit
            </button>
          }
        />
      </div>
    </div>
  );
}

export default MerchClient;
