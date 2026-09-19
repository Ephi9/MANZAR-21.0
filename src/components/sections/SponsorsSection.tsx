'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Sponsor {
  name: string;
  image?: string;
  logo?: React.ReactNode;
  imgClassName?: string;
  whiteBg?: boolean;
}

const SPONSORS: Sponsor[] = [
  {
    name: 'Phoenix Marketcity',
    image: '/sponsors/phoenix-marketcity-clean.png',
    imgClassName: 'h-16 sm:h-20 w-auto max-w-[85px] sm:max-w-[100px]',
  },
  {
    name: 'Hell Energy',
    image: '/sponsors/hell-energy-clean.png',
    imgClassName: 'h-12 sm:h-15 w-auto max-w-[155px] sm:max-w-[185px]',
  },
  {
    name: 'Krafton',
    image: '/sponsors/krafton-clean.png',
    imgClassName: 'h-12 sm:h-15 w-auto max-w-[175px] sm:max-w-[210px]',
  },
  {
    name: 'Kreative Keeda',
    image: '/sponsors/kreative-keeda-clean.png',
    imgClassName: 'h-11 sm:h-14 w-auto max-w-[135px] sm:max-w-[155px]',
    whiteBg: true,
  },
  {
    name: 'Sohrai Beauty',
    image: '/sponsors/sohrai-clean.png',
    imgClassName: 'h-11 sm:h-14 w-auto max-w-[125px] sm:max-w-[145px]',
    whiteBg: true,
  },
  {
    name: 'Dublin Square',
    whiteBg: true,
    logo: (
      <div className="flex flex-col items-center justify-center text-center py-0.5">
        <div className="flex items-center gap-1 mb-0.5">
          <svg className="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.84L18 11.2V18h-2v-6H8v6H6v-6.8L12 5.84z" />
          </svg>
          <span className="text-[8px] font-mono tracking-[0.25em] text-emerald-700 uppercase font-bold">
            VENUE PARTNER
          </span>
        </div>
        <span className="font-heading font-black text-base sm:text-lg tracking-wider text-slate-950 leading-tight">
          DUBLIN <span className="text-emerald-600">SQUARE</span>
        </span>
        <span className="text-[8px] font-mono tracking-[0.2em] text-slate-500 uppercase mt-0.5">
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
                {sponsor.whiteBg ? (
                  <div className="h-16 sm:h-20 w-full max-w-[155px] sm:max-w-[175px] bg-white rounded-xl flex items-center justify-center px-3 py-2 shadow-lg shadow-white/10 group-hover:shadow-white/20 transition-all duration-300">
                    {sponsor.image ? (
                      <img
                        src={sponsor.image}
                        alt={`${sponsor.name} Logo`}
                        className={`${sponsor.imgClassName || 'max-h-12 max-w-[140px]'} object-contain`}
                      />
                    ) : (
                      sponsor.logo
                    )}
                  </div>
                ) : (
                  sponsor.image ? (
                    <img
                      src={sponsor.image}
                      alt={`${sponsor.name} Logo`}
                      className={`${sponsor.imgClassName || 'max-h-16 max-w-[150px]'} object-contain filter drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)] group-hover:drop-shadow-[0_4px_22px_rgba(255,255,255,0.3)] opacity-90 group-hover:opacity-100 transition-all duration-300`}
                    />
                  ) : (
                    <div className="opacity-90 group-hover:opacity-100 transition-opacity filter drop-shadow-[0_2px_12px_rgba(52,211,153,0.2)] group-hover:drop-shadow-[0_4px_22px_rgba(52,211,153,0.35)]">
                      {sponsor.logo}
                    </div>
                  )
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

