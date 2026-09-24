'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface ThreeDManzarLogoProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

export function ThreeDManzarLogo({ springX, springY }: ThreeDManzarLogoProps) {
  // Convert mouse offsets (-30 to +30) into 3D rotation angles
  const rotateX = useTransform(springY, [-30, 30], [12, -12]);
  const rotateY = useTransform(springX, [-30, 30], [-14, 14]);
  const glareX = useTransform(springX, [-30, 30], ['-30%', '130%']);

  return (
    <div
      className="relative flex flex-col items-center justify-center my-2 sm:my-4 select-none"
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          y: [-4, 4, -4],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative flex flex-col items-center justify-center cursor-grab active:cursor-grabbing"
      >
        {/* ============================================================== */}
        {/* 3D MANZAR MAIN LETTERMARK (EXTRUDED MULTI-LAYER 3D)           */}
        {/* ============================================================== */}
        <div className="relative font-stencil tracking-wider text-center" style={{ transformStyle: 'preserve-3d' }}>
          
          {/* Layer -4: Deep Volumetric Colored Drop Glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 block text-5xl sm:text-7xl md:text-9xl lg:text-[10.5rem] font-black uppercase leading-none text-indigo-600/50 blur-[35px]"
            style={{ transform: 'translateZ(-40px)' }}
          >
            MANZAR
          </div>

          {/* Layer -3: Dark Extruded Shadow Bed */}
          <div
            aria-hidden="true"
            className="absolute inset-0 block text-5xl sm:text-7xl md:text-9xl lg:text-[10.5rem] font-black uppercase leading-none text-black/90 blur-[8px]"
            style={{ transform: 'translateZ(-20px)' }}
          >
            MANZAR
          </div>

          {/* Layer -2: Deep Bevel Rim (Dark Gunmetal) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 block text-5xl sm:text-7xl md:text-9xl lg:text-[10.5rem] font-black uppercase leading-none text-zinc-900 select-none"
            style={{ transform: 'translateZ(-10px)' }}
          >
            MANZAR
          </div>

          {/* Layer -1: Extruded Side Walls (Chiseled Titanium Bevel) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 block text-5xl sm:text-7xl md:text-9xl lg:text-[10.5rem] font-black uppercase leading-none text-zinc-700 select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
            style={{ transform: 'translateZ(5px)' }}
          >
            MANZAR
          </div>

          {/* Layer 0: Mid Metallic Facet */}
          <div
            aria-hidden="true"
            className="absolute inset-0 block text-5xl sm:text-7xl md:text-9xl lg:text-[10.5rem] font-black uppercase leading-none text-zinc-400 select-none"
            style={{ transform: 'translateZ(12px)' }}
          >
            MANZAR
          </div>

          {/* Layer +1: Front Polished Face with Specular Metallic Light Sheen */}
          <div
            className="relative block text-5xl sm:text-7xl md:text-9xl lg:text-[10.5rem] font-black uppercase leading-none select-none overflow-hidden"
            style={{
              transform: 'translateZ(22px)',
              transformStyle: 'preserve-3d',
            }}
          >
            <span
              className="block bg-gradient-to-b from-white via-zinc-100 to-zinc-300 bg-clip-text text-transparent drop-shadow-[0_20px_50px_rgba(255,255,255,0.4)]"
              style={{
                textShadow:
                  '0 1px 0 #d4d4d8, 0 2px 0 #a1a1aa, 0 3px 0 #71717a, 0 4px 0 #52525b, 0 5px 0 #3f3f46, 0 10px 25px rgba(0,0,0,0.7)',
              }}
            >
              MANZAR
            </span>

            {/* Dynamic Specular Spotlight Glint Sweeping Across Front Face */}
            <motion.div
              style={{ x: glareX }}
              className="absolute inset-y-0 w-32 -skew-x-25 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none mix-blend-overlay"
            />
          </div>
        </div>

        {/* ============================================================== */}
        {/* 3D "21.0" EDITION BADGE WITH CHROME & GOLD DEPTH               */}
        {/* ============================================================== */}
        <div
          className="relative inline-block mt-1 sm:mt-2 select-none"
          style={{ transform: 'translateZ(32px)', transformStyle: 'preserve-3d' }}
        >
          {/* 3D Drop Glow for 21.0 */}
          <div
            aria-hidden="true"
            className="absolute inset-0 text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-widest text-amber-500/40 blur-[20px]"
            style={{ transform: 'translateZ(-15px)' }}
          >
            21.0
          </div>

          {/* Beveled Extrusion Depth for 21.0 */}
          <div
            aria-hidden="true"
            className="absolute inset-0 text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-widest text-zinc-900"
            style={{ transform: 'translateZ(-6px)' }}
          >
            21.0
          </div>

          {/* Front Glowing Chrome Facet for 21.0 */}
          <h2
            className="relative text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-widest font-mono"
            style={{
              transform: 'translateZ(10px)',
              textShadow:
                '0 1px 0 #d97706, 0 2px 0 #b45309, 0 3px 0 #4f46e5, 0 8px 20px rgba(99,102,241,0.5)',
            }}
          >
            <span className="bg-gradient-to-b from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
              2
            </span>
            <span className="bg-gradient-to-b from-indigo-200 via-purple-300 to-pink-400 bg-clip-text text-transparent">
              1.0
            </span>
          </h2>
        </div>
      </motion.div>
    </div>
  );
}
