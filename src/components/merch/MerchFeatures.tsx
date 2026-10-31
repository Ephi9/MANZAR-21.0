'use client';

import React from 'react';
import { Layers, Sparkles, Feather, MapPin } from 'lucide-react';

export function MerchFeatures() {
  const features = [
    {
      icon: Layers,
      title: '240 – 400 GSM Heavyweight',
      desc: 'Engineered with high-density yarn that holds an architectural drop without clinging or feeling transparent.',
    },
    {
      icon: Sparkles,
      title: 'High-Density Screenprint',
      desc: 'Plastisol and puff inks cured under high temperatures. Wash-tested to survive 50+ festival laundry cycles without cracking.',
    },
    {
      icon: Feather,
      title: 'Bio-Washed 100% Cotton',
      desc: 'Pre-shrunk ring-spun combed cotton treated with enzyme wash for broken-in vintage drape from the very first wear.',
    },
    {
      icon: MapPin,
      title: 'ICT Mumbai Campus Pickup',
      desc: 'Zero shipping delays or missing couriers. Pick up directly at the Main Foyer Merch Desk with your digital reservation pass.',
    },
  ];

  return (
    <section className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-xs font-mono uppercase tracking-widest text-orange-400 font-bold">
          CRAFT & MATERIALS
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-heading mt-1">
          Engineered for the Crowd, Built to Last
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
          We refused to use cheap promotional promo tees. Every MANZAR 21.0 garment was designed from the ground up to rival top-tier streetwear brands.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feat, index) => {
          const Icon = feat.icon;
          return (
            <div
              key={index}
              className="group relative rounded-2xl border border-white/10 bg-[#0c0e14] p-6 transition-all duration-300 hover:border-orange-500/30 hover:bg-[#121520] hover:-translate-y-1 shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-4 group-hover:scale-110 transition-transform">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">{feat.title}</h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{feat.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MerchFeatures;
