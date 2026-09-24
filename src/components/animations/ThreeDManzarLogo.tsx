'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface ThreeDManzarLogoProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

export function ThreeDManzarLogo({ springX, springY }: ThreeDManzarLogoProps) {
  // Convert mouse offsets into subtle, natural 3D rotation angles
  const rotateX = useTransform(springY, [-30, 30], [8, -8]);
  const rotateY = useTransform(springX, [-30, 30], [-10, 10]);

  return (
    <div
      className="relative flex flex-col items-center justify-center select-none py-2"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          y: [-3, 3, -3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative flex flex-col items-center justify-center"
      >
        {/* ============================================================== */}
        {/* 3D MANZAR LOGO (CLEAN 3D CHISELED DEPTH - ZERO FILM/BOX)       */}
        {/* ============================================================== */}
        <h1
          className="font-stencil tracking-wider text-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Main 3D Extruded Letters */}
          <span
            className="block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none bg-gradient-to-b from-white via-zinc-100 to-zinc-300 bg-clip-text text-transparent drop-shadow-[0_15px_40px_rgba(255,255,255,0.25)] select-none"
            style={{
              textShadow:
                '0 1px 0 #e4e4e7, 0 2px 0 #d4d4d8, 0 3px 0 #a1a1aa, 0 4px 0 #71717a, 0 5px 0 #52525b, 0 6px 0 #3f3f46, 0 8px 16px rgba(0,0,0,0.85), 0 15px 35px rgba(99,102,241,0.3)',
            }}
          >
            MANZAR
          </span>

          {/* ============================================================== */}
          {/* 3D "21.0" - EXACT INITIAL STENCIL FONT & VIBRANT GRADIENT     */}
          {/* ============================================================== */}
          <span
            className="inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal tracking-widest bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent mt-2 select-none"
            style={{
              textShadow:
                '0 1px 0 rgba(251,191,36,0.6), 0 2px 0 rgba(245,158,11,0.5), 0 3px 0 rgba(99,102,241,0.5), 0 4px 0 rgba(168,85,247,0.4), 0 8px 25px rgba(99,102,241,0.5)',
            }}
          >
            21.0
          </span>
        </h1>
      </motion.div>
    </div>
  );
}
