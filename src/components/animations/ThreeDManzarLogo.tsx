'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface ThreeDManzarLogoProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

export function ThreeDManzarLogo({ springX, springY }: ThreeDManzarLogoProps) {
  // Realistic 3D perspective rotation tracking mouse
  const rotateX = useTransform(springY, [-30, 30], [14, -14]);
  const rotateY = useTransform(springX, [-30, 30], [-16, 16]);

  // Dynamic light sheen position sliding across front face with cursor
  const sheenX = useTransform(springX, [-30, 30], [-40, 40]);
  const sheenY = useTransform(springY, [-30, 30], [-25, 25]);

  return (
    <div
      className="relative flex flex-col items-center justify-center select-none py-4 px-2"
      style={{ perspective: 1200 }}
    >
      {/* Accessible semantic heading for screen readers & SEO */}
      <h1 className="sr-only">MANZAR 21.0 - Cultural Festival</h1>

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
        className="relative flex flex-col items-center justify-center"
      >
        {/* ============================================================== */}
        {/* 1. 3D CHISELED "MANZAR" LOGO (CRISP MULTI-LAYER EXTRUSION)     */}
        {/* ============================================================== */}
        <div
          className="relative grid grid-cols-1 grid-rows-1 items-center justify-center font-stencil tracking-wider"
          style={{ transformStyle: 'preserve-3d' }}
          aria-hidden="true"
        >
          {/* Deep Ambient Stage Drop Shadow (Cast bottom-right from corner light) */}
          <span
            className="col-start-1 row-start-1 block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none text-black/90 blur-[18px] select-none pointer-events-none"
            style={{
              transform: 'translate3d(24px, 28px, -24px)',
            }}
          >
            MANZAR
          </span>

          {/* Crisp Contact Shadow */}
          <span
            className="col-start-1 row-start-1 block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none text-black/85 blur-[5px] select-none pointer-events-none"
            style={{
              transform: 'translate3d(14px, 16px, -12px)',
            }}
          >
            MANZAR
          </span>

          {/* Extrusion Layer 5: Dark Obsidian Steel */}
          <span
            className="col-start-1 row-start-1 block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none text-zinc-900 select-none pointer-events-none"
            style={{
              transform: 'translate3d(9px, 9px, 0px)',
            }}
          >
            MANZAR
          </span>

          {/* Extrusion Layer 4: Deep Titanium Charcoal */}
          <span
            className="col-start-1 row-start-1 block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none text-zinc-700 select-none pointer-events-none"
            style={{
              transform: 'translate3d(7px, 7px, 5px)',
            }}
          >
            MANZAR
          </span>

          {/* Extrusion Layer 3: Machined Slate */}
          <span
            className="col-start-1 row-start-1 block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none text-zinc-500 select-none pointer-events-none"
            style={{
              transform: 'translate3d(5px, 5px, 10px)',
            }}
          >
            MANZAR
          </span>

          {/* Extrusion Layer 2: Polished Steel Chamfer */}
          <span
            className="col-start-1 row-start-1 block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none text-zinc-400 select-none pointer-events-none"
            style={{
              transform: 'translate3d(3px, 3px, 15px)',
            }}
          >
            MANZAR
          </span>

          {/* Extrusion Layer 1: Bright Silver Bevel Highlight */}
          <span
            className="col-start-1 row-start-1 block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none text-zinc-200 select-none pointer-events-none"
            style={{
              transform: 'translate3d(1.5px, 1.5px, 19px)',
            }}
          >
            MANZAR
          </span>

          {/* FRONT FACE: Ultra-Crisp Platinum Chrome with Corner Specular Rim */}
          <span
            className="col-start-1 row-start-1 block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none bg-gradient-to-b from-white via-zinc-100 to-zinc-300 bg-clip-text text-transparent select-none relative"
            style={{
              transform: 'translate3d(0px, 0px, 24px)',
              filter: 'drop-shadow(-1px -1px 0px rgba(255,255,255,0.95)) drop-shadow(0 15px 35px rgba(255,255,255,0.2))',
            }}
          >
            MANZAR
          </span>
        </div>

        {/* ============================================================== */}
        {/* 2. 3D "21.0" - INITIAL COLOR GRADIENT WITH 3D LIGHTING & DEPTH */}
        {/* ============================================================== */}
        <div
          className="relative grid grid-cols-1 grid-rows-1 items-center justify-center font-stencil tracking-widest mt-1 sm:mt-2"
          style={{ transformStyle: 'preserve-3d' }}
          aria-hidden="true"
        >
          {/* Deep Stage Drop Shadow */}
          <span
            className="col-start-1 row-start-1 inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal text-black/85 blur-[12px] select-none pointer-events-none"
            style={{
              transform: 'translate3d(18px, 20px, -20px)',
            }}
          >
            21.0
          </span>

          {/* Contact Depth Shadow */}
          <span
            className="col-start-1 row-start-1 inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal text-slate-950 blur-[4px] select-none pointer-events-none"
            style={{
              transform: 'translate3d(10px, 12px, -8px)',
            }}
          >
            21.0
          </span>

          {/* Extrusion Layer 4: Deep Shadow Tones matching Amber-Indigo-Purple */}
          <span
            className="col-start-1 row-start-1 inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal bg-gradient-to-r from-amber-950 via-slate-950 to-purple-950 bg-clip-text text-transparent select-none pointer-events-none"
            style={{
              transform: 'translate3d(7px, 7px, 1px)',
            }}
          >
            21.0
          </span>

          {/* Extrusion Layer 3: Mid-Depth Bronze & Dark Violet */}
          <span
            className="col-start-1 row-start-1 inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal bg-gradient-to-r from-amber-800 via-indigo-900 to-purple-900 bg-clip-text text-transparent select-none pointer-events-none"
            style={{
              transform: 'translate3d(5px, 5px, 6px)',
            }}
          >
            21.0
          </span>

          {/* Extrusion Layer 2: Rich Amber, Indigo, Royal Purple Flanks */}
          <span
            className="col-start-1 row-start-1 inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal bg-gradient-to-r from-amber-600 via-indigo-600 to-purple-700 bg-clip-text text-transparent select-none pointer-events-none"
            style={{
              transform: 'translate3d(3px, 3px, 11px)',
            }}
          >
            21.0
          </span>

          {/* Extrusion Layer 1: Bright Chamfer Flank */}
          <span
            className="col-start-1 row-start-1 inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal bg-gradient-to-r from-amber-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent select-none pointer-events-none"
            style={{
              transform: 'translate3d(1.5px, 1.5px, 16px)',
            }}
          >
            21.0
          </span>

          {/* FRONT FACE: Authentic Initial Gradient with 3D Specular Rim Light */}
          <span
            className="col-start-1 row-start-1 inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent select-none relative"
            style={{
              transform: 'translate3d(0px, 0px, 22px)',
              filter: 'drop-shadow(-1px -1px 0px rgba(254,240,138,0.85)) drop-shadow(0 10px 25px rgba(99,102,241,0.5))',
            }}
          >
            21.0
          </span>
        </div>

        {/* Dynamic Specular Reflection Sheen drifting across the 3D logo surface */}
        <motion.div
          style={{
            x: sheenX,
            y: sheenY,
            transform: 'translateZ(26px)',
          }}
          className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/10 to-transparent blur-md"
        />
      </motion.div>
    </div>
  );
}
