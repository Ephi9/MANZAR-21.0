'use client';

import React from 'react';
import { ShieldCheck, Truck, RefreshCw, Gift } from 'lucide-react';

export function MerchTrustBar() {
  const trustPoints = [
    {
      icon: ShieldCheck,
      title: 'Online Pre-Order',
      subtitle: 'Scan QR & upload proof to reserve',
    },
    {
      icon: Truck,
      title: 'Campus / Porter Pickup',
      subtitle: 'Pickup at ICT or Porter by yourself',
    },
    {
      icon: RefreshCw,
      title: 'On-Spot Size Exchange',
      subtitle: 'Try it on before you finalize',
    },
    {
      icon: Gift,
      title: 'Free Collector Goodies',
      subtitle: 'Holographic stickers with each piece',
    },
  ];

  return (
    <section className="relative z-10 w-full border-b border-white/10 bg-[#0d0f14]/80 backdrop-blur-md py-6 px-4">
      <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {trustPoints.map((point, index) => {
          const Icon = point.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-3.5 rounded-xl border border-white/5 bg-white/2 p-3 sm:p-4 transition-all duration-200 hover:border-orange-500/30 hover:bg-orange-500/4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-white tracking-wide truncate">
                  {point.title}
                </p>
                <p className="text-[11px] sm:text-xs text-zinc-400 truncate">{point.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MerchTrustBar;
