'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { SectionEntrance } from '@/components/animations/AaaMotionPrimitives';

interface Sponsor {
  name: string;
  image: string;
  slotClassName: string;
  whiteBg?: boolean;
}

const SPONSORS: Sponsor[] = [
  {
    name: 'Phoenix Marketcity',
    image: '/sponsors/phoenix-marketcity-clean.png',
    slotClassName: 'h-16 w-16 sm:h-18 sm:w-18',
  },
  {
    name: 'Hell Energy',
    image: '/sponsors/hell-energy-clean.png',
    slotClassName: 'h-10 sm:h-12 w-[135px] sm:w-[155px]',
  },
  {
    name: 'Krafton',
    image: '/sponsors/krafton-clean.png',
    slotClassName: 'h-9 sm:h-11 w-[145px] sm:w-[165px]',
  },
  {
    name: 'Kreative Keeda',
    image: '/sponsors/kreative-keeda-clean.png',
    slotClassName: 'h-11 sm:h-13 w-[130px] sm:w-[145px]',
    whiteBg: true,
  },
  {
    name: 'Sohrai Beauty',
    image: '/sponsors/sohrai-clean.png',
    slotClassName: 'h-11 sm:h-13 w-[120px] sm:w-[140px]',
    whiteBg: true,
  },
  {
    name: 'Dublin Square',
    image: '/sponsors/dublin-square-trimmed.png',
    slotClassName: 'h-11 sm:h-13 w-[125px] sm:w-[145px]',
    whiteBg: true,
  },
];

export function SponsorsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-24 overflow-hidden bg-black text-white relative">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.12),rgba(255,255,255,0))]" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionEntrance variant="reactor-surge" className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-heading">
            PREVIOUS SPONSORS
          </h2>
          <p className="text-sm text-slate-400 mt-3">
            Proudly partnered with global leaders, entertainment giants, and creative visionaries across previous editions of MANZAR.
          </p>
        </SectionEntrance>

        {/* Smooth 3D Perspective Faction Emblem Flip-In Stagger */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 lg:gap-8 items-center justify-items-center max-w-6xl mx-auto [perspective:1100px]">
          {SPONSORS.map((sponsor, idx) => (
            <motion.div
              key={sponsor.name}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, rotateX: -18, rotateY: 10, y: 20, scale: 0.94 }
              }
              whileInView={{ opacity: 1, rotateX: 0, rotateY: 0, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.72,
                delay: idx * 0.065,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -5, scale: 1.03, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }
              }
              className="flex flex-col items-center justify-center gap-3 group cursor-default w-full max-w-[165px] will-change-transform"
            >
              {/* Fixed Height & Centered Logo Slot */}
              <div className="h-20 sm:h-22 w-full flex items-center justify-center">
                {sponsor.whiteBg ? (
                  <div className="h-16 sm:h-18 w-full max-w-[145px] sm:max-w-[160px] bg-white rounded-xl flex items-center justify-center p-2 shadow-lg shadow-white/10 group-hover:shadow-white/20 transition-all duration-300">
                    <div className={`relative ${sponsor.slotClassName}`}>
                      <Image
                        src={sponsor.image}
                        alt={`${sponsor.name} Logo`}
                        fill
                        sizes="165px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                ) : (
                  <div className={`relative ${sponsor.slotClassName}`}>
                    <Image
                      src={sponsor.image}
                      alt={`${sponsor.name} Logo`}
                      fill
                      sizes="165px"
                      className="object-contain filter drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)] group-hover:drop-shadow-[0_4px_22px_rgba(255,255,255,0.3)] opacity-90 group-hover:opacity-100 transition-all duration-300"
                    />
                  </div>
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
