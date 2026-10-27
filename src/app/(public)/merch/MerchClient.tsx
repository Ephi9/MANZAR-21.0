'use client';

import * as React from 'react';
import ClothingRailHero from '@/components/ui/product-rail-gallery';
import { RAIL_DEMO_ITEMS } from '@/components/ui/product-rail-demo';

export function MerchClient() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-black text-white pt-24 pb-16">
      <ClothingRailHero
        items={RAIL_DEMO_ITEMS}
        hanger="wood"
        heading="A clothing rail you can handle, right on the page."
        caption="Brush along the rail, slide a hanger, lift a piece to see the back."
        autoplay={true}
        action={
          <button
            type="button"
            className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black shadow-lg shadow-white/10 outline-none transition-all hover:bg-neutral-200 hover:scale-105 active:scale-95"
          >
            Shop the edit
          </button>
        }
      />
    </div>
  );
}

export default MerchClient;
