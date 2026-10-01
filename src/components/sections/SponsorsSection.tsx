'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Sponsor {
  name: string;
  image: string;
  imgClassName?: string;
  whiteBg?: boolean;
}

const SPONSORS: Sponsor[] = [
  {
    name: 'Phoenix Marketcity',
    image: '/sponsors/phoenix-marketcity-clean.png',
    imgClassName: 'h-16 w-16 sm:h-18 sm:w-18 object-contain',
  },
  {
    name: 'Hell Energy',
    image: '/sponsors/hell-energy-clean.png',
    imgClassName: 'h-10 sm:h-12 w-auto max-w-[135px] sm:max-w-[155px] object-contain',
  },
  {
    name: 'Krafton',
    image: '/sponsors/krafton-clean.png',
    imgClassName: 'h-9 sm:h-11 w-auto max-w-[145px] sm:max-w-[165px] object-contain',
  },
  {
    name: 'Kreative Keeda',
    image: '/sponsors/kreative-keeda-clean.png',
    imgClassName: 'h-11 sm:h-13 w-auto max-w-[130px] sm:max-w-[145px] object-contain',
    whiteBg: true,
  },
  {
    name: 'Sohrai Beauty',
    image: '/sponsors/sohrai-clean.png',
    imgClassName: 'h-11 sm:h-13 w-auto max-w-[120px] sm:max-w-[140px] object-contain',
    whiteBg: true,
  },
  {
    name: 'Dublin Square',
    image: '/sponsors/dublin-square-trimmed.png',
    imgClassName: 'h-11 sm:h-13 w-auto max-w-[125px] sm:max-w-[145px] object-contain',
    whiteBg: true,
  },
];

export function SponsorsSection() {
  return (
    <section className="py-24 overflow-hidden bg-black text-white relative">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.12),rgba(255,255,255,0))]" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase font-mono tracking-widest text-amber-400 border border-amber-400/30 px-3.5 py-1 rounded-full bg-amber-400/10">
            Past Brand Associations
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-4 font-heading">
            PREVIOUS SPONSORS
          </h2>
          <p className="text-sm text-slate-400 mt-3">
            Proudly partnered with global leaders, entertainment giants, and creative visionaries across previous editions of MANZAR.
          </p>
        </div>

        {/* Clean, Borderless Sponsor Showcase with Fixed Pacing and Relative Optical Scaling */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 lg:gap-8 items-center justify-items-center max-w-6xl mx-auto">
          {SPONSORS.map((sponsor) => (
            <motion.div
              key={sponsor.name}
              whileHover={{ y: -6, scale: 1.05 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center gap-3 group cursor-default w-full max-w-[165px]"
            >
              {/* Fixed Height & Centered Logo Slot */}
              <div className="h-20 sm:h-22 w-full flex items-center justify-center">
                {sponsor.whiteBg ? (
                  <div className="h-16 sm:h-18 w-full max-w-[145px] sm:max-w-[160px] bg-white rounded-xl flex items-center justify-center p-2 shadow-lg shadow-white/10 group-hover:shadow-white/20 transition-all duration-300">
                    <img
                      src={sponsor.image}
                      alt={`${sponsor.name} Logo`}
                      loading="lazy"
                      decoding="async"
                      className={sponsor.imgClassName}
                    />
                  </div>
                ) : (
                  <img
                    src={sponsor.image}
                    alt={`${sponsor.name} Logo`}
                    loading="lazy"
                    decoding="async"
                    className={`${sponsor.imgClassName} filter drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)] group-hover:drop-shadow-[0_4px_22px_rgba(255,255,255,0.3)] opacity-90 group-hover:opacity-100 transition-all duration-300`}
                  />
                )}
              </div>

              {/* Sponsor Name with Uniform Spacing */}
              <span className="text-xs sm:text-sm font-bold tracking-wider text-slate-400 group-hover:text-white transition-colors text-center font-heading">
                {sponsor.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

