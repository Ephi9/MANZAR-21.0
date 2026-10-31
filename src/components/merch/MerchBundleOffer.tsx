'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Plus, Gift, Check, ShoppingBag } from 'lucide-react';
import { MERCH_PRODUCTS, MerchProduct } from '@/data/merch-data';

interface MerchBundleOfferProps {
  onAddBundle: (
    items: { product: MerchProduct; size: string; quantity: number }[]
  ) => void;
}

export function MerchBundleOffer({ onAddBundle }: MerchBundleOfferProps) {
  const hoodie = MERCH_PRODUCTS.find((p) => p.id === 'hoodie-heather')!;
  const [selectedTeeId, setSelectedTeeId] = useState<string>('bone-tee');
  const [hoodieSize, setHoodieSize] = useState<string>('L');
  const [teeSize, setTeeSize] = useState<string>('L');
  const [isAdded, setIsAdded] = useState(false);

  const selectedTee = MERCH_PRODUCTS.find((p) => p.id === selectedTeeId)!;

  const originalTotal = hoodie.originalPrice + selectedTee.originalPrice; // 1299 + 699 = 1998
  const bundleRegularPrice = hoodie.price + selectedTee.price; // 649 + 489 = 1138
  const bundlePrice = 989; // Extra ₹149 combo savings!
  const totalSavings = originalTotal - bundlePrice; // 1998 - 989 = 1009 savings!

  const handleAddBundle = () => {
    onAddBundle([
      { product: hoodie, size: hoodieSize, quantity: 1 },
      { product: selectedTee, size: teeSize, quantity: 1 },
    ]);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2400);
  };

  return (
    <section className="relative z-10 w-full max-w-7xl mx-auto px-4 py-12">
      <div className="relative overflow-hidden rounded-3xl border border-orange-500/30 bg-gradient-to-br from-[#121520] via-[#0c0e14] to-[#1a1310] p-6 sm:p-10 shadow-2xl">
        {/* Ambient background glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 -bottom-24 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Column: Heading & Perks */}
          <div className="flex-1 space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-orange-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Limited Festival Bundle Deal</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white font-heading">
              THE 21.0 FESTIVAL POWER PACK
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xl leading-relaxed">
              Pair the 400 GSM Heavyweight Stencil Hoodie with any Oversized Graphic Tee and unlock an
              instant extra ₹149 combo discount plus a complimentary MANZAR metal pin and vinyl sticker pack.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs font-mono text-zinc-300">
              <div className="flex items-center gap-1.5">
                <Gift className="w-4 h-4 text-amber-400" />
                <span>Free Collectible Metal Pin</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Gift className="w-4 h-4 text-orange-400" />
                <span>Holographic Sticker Sheet</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Combo Selector & Pricing */}
          <div className="w-full lg:w-auto flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 backdrop-blur-md">
            {/* Visual Product Pair */}
            <div className="flex items-center gap-2 sm:gap-4 justify-center">
              {/* Hoodie Thumbnail */}
              <div className="flex flex-col items-center">
                <div className="relative h-28 w-24 sm:h-36 sm:w-28 rounded-xl border border-white/10 bg-black/40 p-2 overflow-hidden flex items-center justify-center">
                  <Image
                    src={hoodie.images.front}
                    alt={hoodie.name}
                    fill
                    sizes="120px"
                    className="object-contain p-1"
                  />
                </div>
                <span className="text-[10px] font-mono font-bold text-zinc-300 mt-1 truncate max-w-[100px]">
                  Hoodie
                </span>
                <select
                  value={hoodieSize}
                  onChange={(e) => setHoodieSize(e.target.value)}
                  aria-label="Select hoodie size for combo"
                  className="mt-1 rounded bg-black/70 border border-white/20 px-2 py-0.5 text-[11px] font-mono text-white cursor-pointer"
                >
                  {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                    <option key={sz} value={sz}>
                      Size {sz}
                    </option>
                  ))}
                </select>
              </div>

              {/* Plus Sign */}
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400">
                <Plus className="w-4 h-4" />
              </div>

              {/* Tee Thumbnail */}
              <div className="flex flex-col items-center">
                <div className="relative h-28 w-24 sm:h-36 sm:w-28 rounded-xl border border-white/10 bg-black/40 p-2 overflow-hidden flex items-center justify-center">
                  <Image
                    src={selectedTee.images.front}
                    alt={selectedTee.name}
                    fill
                    sizes="120px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="flex gap-1 mt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedTeeId('bone-tee')}
                    aria-label="Select Resonance Bone Tee for combo"
                    className={`h-4 w-4 rounded-full border cursor-pointer ${
                      selectedTeeId === 'bone-tee'
                        ? 'border-white ring-1 ring-white'
                        : 'border-white/30'
                    }`}
                    style={{ backgroundColor: '#EFEBE2' }}
                    title="Resonance Bone"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedTeeId('cc-graphic')}
                    aria-label="Select Electric Noir Tee for combo"
                    className={`h-4 w-4 rounded-full border cursor-pointer ${
                      selectedTeeId === 'cc-graphic'
                        ? 'border-white ring-1 ring-white'
                        : 'border-white/30'
                    }`}
                    style={{ backgroundColor: '#101214' }}
                    title="Electric Noir"
                  />
                </div>
                <select
                  value={teeSize}
                  onChange={(e) => setTeeSize(e.target.value)}
                  aria-label="Select tee size for combo"
                  className="mt-1 rounded bg-black/70 border border-white/20 px-2 py-0.5 text-[11px] font-mono text-white cursor-pointer"
                >
                  {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                    <option key={sz} value={sz}>
                      Size {sz}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="mt-4 w-full border-t border-white/10 pt-3 flex items-center justify-between font-mono">
              <div className="text-left">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">₹{bundlePrice}</span>
                  <span className="text-xs text-zinc-500 line-through">₹{bundleRegularPrice}</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold block">
                  Total MRP ₹{originalTotal} · Save ₹{totalSavings}
                </span>
              </div>
              <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                51% OFF COMBO
              </span>
            </div>

            {/* Action CTA */}
            <button
              type="button"
              onClick={handleAddBundle}
              className={`mt-3 w-full py-2.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg ${
                isAdded
                  ? 'bg-emerald-500 text-black'
                  : 'bg-white text-black hover:bg-zinc-200 hover:scale-[1.01]'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Combo Added to Bag!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Reserve Combo Pack (₹{bundlePrice})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MerchBundleOffer;
