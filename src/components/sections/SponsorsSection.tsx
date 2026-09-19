'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Sponsor {
  name: string;
  image?: string;
  logo?: React.ReactNode;
  imgClassName?: string;
}

const SPONSORS: Sponsor[] = [
  {
    name: 'Phoenix Marketcity',
    image: '/sponsors/phoenix-marketcity-clean.png',
    // 1:1 circular ratio: optical height ~72px, bounded width
    imgClassName: 'h-16 sm:h-20 w-auto max-w-[85px] sm:max-w-[100px]',
  },
  {
    name: 'Hell Energy',
    image: '/sponsors/hell-energy-clean.png',
    // 2.93:1 wide ratio: wider max-w so text and devil icon are bold and clear
    imgClassName: 'h-12 sm:h-15 w-auto max-w-[155px] sm:max-w-[185px]',
  },
  {
    name: 'Krafton',
    image: '/sponsors/krafton-clean.png',
    // 3.89:1 ultra-wide ratio: widest max-w so Krafton Esports text is sharp and legible
    imgClassName: 'h-12 sm:h-15 w-auto max-w-[175px] sm:max-w-[210px]',
  },
  {
    name: 'Kreative Keeda',
    image: '/sponsors/kreative-keeda-clean.png',
    // 2.12:1 wide ratio: balanced height and width
    imgClassName: 'h-14 sm:h-18 w-auto max-w-[150px] sm:max-w-[175px]',
  },
  {
    name: 'Sohrai Beauty',
    image: '/sponsors/sohrai-clean.png',
    // 1.67:1 ratio: scaled for clear visibility of the Sohrai arch & typography
    imgClassName: 'h-14 sm:h-18 w-auto max-w-[140px] sm:max-w-[165px]',
  },
  {
    name: 'Dublin Square',
    logo: (
      <div className="flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-1.5 mb-1 opacity-95">
          <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.84L18 11.2V18h-2v-6H8v6H6v-6.8L12 5.84z" />
          </svg>
          <span className="text-[9px] font-mono tracking-[0.25em] text-emerald-400 uppercase font-semibold">
            VENUE PARTNER
          </span>
        </div>
        <span className="font-heading font-black text-lg sm:text-2xl tracking-wider text-white">
          DUBLIN <span className="text-emerald-400">SQUARE</span>
        </span>
        <span className="text-[9px] font-mono tracking-[0.2em] text-slate-400 uppercase mt-0.5">
          PHOENIX MARKETCITY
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

        {/* Clean, Borderless Sponsor Showcase with Relative Optical Scaling */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-10 items-center justify-items-center max-w-7xl mx-auto">
          {SPONSORS.map((sponsor) => (
            <motion.div
              key={sponsor.name}
              whileHover={{ y: -6, scale: 1.06 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center gap-4 group cursor-default w-full"
            >
              {/* Floating Logo with Optimized Relative Scaling (No Card / No Box) */}
              <div className="h-24 sm:h-28 w-full flex items-center justify-center px-2">
                {sponsor.image ? (
                  <img
                    src={sponsor.image}
                    alt={`${sponsor.name} Logo`}
                    className={`${sponsor.imgClassName || 'max-h-16 max-w-[150px]'} object-contain filter drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)] group-hover:drop-shadow-[0_4px_22px_rgba(255,255,255,0.3)] opacity-90 group-hover:opacity-100 transition-all duration-300`}
                  />
                ) : (
                  <div className="opacity-90 group-hover:opacity-100 transition-opacity filter drop-shadow-[0_2px_12px_rgba(52,211,153,0.2)] group-hover:drop-shadow-[0_4px_22px_rgba(52,211,153,0.35)]">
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

