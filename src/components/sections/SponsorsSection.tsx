'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Sponsor {
  name: string;
  image?: string;
  logo?: React.ReactNode;
}

const SPONSORS: Sponsor[] = [
  {
    name: 'Phoenix Marketcity',
    image: '/sponsors/phoenix-marketcity.png',
  },
  {
    name: 'Hell Energy',
    image: '/sponsors/hell-energy-transparent.png',
  },
  {
    name: 'Krafton',
    image: '/sponsors/krafton.png',
  },
  {
    name: 'Kreative Keeda',
    image: '/sponsors/kreative-keeda-transparent.png',
  },
  {
    name: 'Sohrai Beauty',
    image: '/sponsors/sohrai-transparent.png',
  },
  {
    name: 'Dublin Square',
    logo: (
      <div className="flex flex-col items-center justify-center">
        <span className="font-heading font-black text-xl sm:text-2xl tracking-wider text-white">
          DUBLIN <span className="text-emerald-400">SQUARE</span>
        </span>
        <span className="text-[9px] font-mono tracking-[0.25em] text-emerald-300/80 uppercase mt-0.5">
          Marketcity Kurla
        </span>
      </div>
    ),
  },
];

export function SponsorsSection() {
  return (
    <section className="py-24 overflow-hidden bg-black text-white relative">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.12),rgba(255,255,255,0))]" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase font-mono tracking-widest text-amber-400 border border-amber-400/30 px-3.5 py-1 rounded-full bg-amber-400/10">
            Official Partners
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-4 font-heading">
            OUR SPONSORS
          </h2>
          <p className="text-sm text-slate-400 mt-3">
            Proudly partnering with global leaders, entertainment giants, and creative visionaries for MANZAR 21.0.
          </p>
        </div>

        {/* Clean, Borderless Sponsor Showcase - NO square cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12 items-center justify-items-center max-w-6xl mx-auto">
          {SPONSORS.map((sponsor) => (
            <motion.div
              key={sponsor.name}
              whileHover={{ y: -6, scale: 1.05 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center gap-4 group cursor-default w-full"
            >
              {/* Floating Logo (No Card / No Box) */}
              <div className="h-20 w-full flex items-center justify-center px-2">
                {sponsor.image ? (
                  <img
                    src={sponsor.image}
                    alt={`${sponsor.name} Logo`}
                    className="max-h-16 max-w-[130px] sm:max-w-[150px] object-contain filter drop-shadow-[0_4px_16px_rgba(255,255,255,0.12)] opacity-85 group-hover:opacity-100 transition-all duration-300"
                  />
                ) : (
                  <div className="opacity-85 group-hover:opacity-100 transition-opacity">
                    {sponsor.logo}
                  </div>
                )}
              </div>

              {/* Sponsor Name */}
              <span className="text-xs sm:text-sm font-bold tracking-wider text-slate-400 group-hover:text-white transition-colors text-center font-heading">
                {sponsor.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Marquee ticker for infinite banner */}
        <div className="mt-20 pt-10 border-t border-white/10 overflow-hidden relative">
          <div className="flex w-max animate-marquee space-x-12 whitespace-nowrap">
            {[...SPONSORS, ...SPONSORS].map((sponsor, idx) => (
              <div
                key={`${sponsor.name}-marquee-${idx}`}
                className="flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>{sponsor.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

