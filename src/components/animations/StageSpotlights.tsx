'use client';

import React, { useEffect, useState } from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface StageSpotlightsProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

export function StageSpotlights({ springX, springY }: StageSpotlightsProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Dynamic beam rotation angles responding to mouse / touch
  // Corners:
  // 1. Top-Left: points towards center (~35deg to 45deg)
  // 2. Top-Right: points towards center (~-35deg to -45deg)
  // 3. Bottom-Left: points towards center (~-35deg to -45deg)
  // 4. Bottom-Right: points towards center (~35deg to 45deg)

  const tlRotate = useTransform(springX, [-30, 30], [38, 48]);
  const tlTilt = useTransform(springY, [-30, 30], [-3, 5]);

  const trRotate = useTransform(springX, [-30, 30], [-48, -38]);
  const trTilt = useTransform(springY, [-30, 30], [-3, 5]);

  const blRotate = useTransform(springX, [-30, 30], [-42, -32]);
  const blTilt = useTransform(springY, [-30, 30], [5, -5]);

  const brRotate = useTransform(springX, [-30, 30], [32, 42]);
  const brTilt = useTransform(springY, [-30, 30], [5, -5]);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10" aria-hidden="true">
      {/* ============================================================== */}
      {/* 1. TOP-LEFT SPOTLIGHT RIG: Golden Amber & Warm Sunrise Beam     */}
      {/* ============================================================== */}
      <div className="absolute -top-10 -left-10 sm:-top-6 sm:-left-6 w-80 sm:w-[500px] h-[600px] sm:h-[800px] origin-top-left pointer-events-none">
        {/* Light Housing Fixture */}
        <div className="relative z-30 flex items-center gap-2 p-3">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-zinc-800 via-zinc-900 to-black border-2 border-amber-400/60 shadow-[0_0_25px_rgba(251,191,36,0.6)] flex items-center justify-center">
            {/* Projector Lens Core */}
            <div className="w-7 h-7 rounded-full bg-amber-200 shadow-[0_0_20px_#fde68a,0_0_40px_#f59e0b] animate-pulse" />
          </div>
          {/* Metal Rig Truss Bar */}
          <div className="h-1.5 w-16 bg-gradient-to-r from-amber-400/40 to-transparent" />
        </div>

        {/* Dynamic Volumetric Beam */}
        <motion.div
          style={{ rotate: tlRotate, x: tlTilt }}
          className="absolute top-10 left-10 w-[350px] sm:w-[550px] h-[600px] sm:h-[850px] origin-top-left pointer-events-none"
        >
          {/* Conical Light Beam Gradient */}
          <div
            className="w-full h-full opacity-60 mix-blend-screen"
            style={{
              clipPath: 'polygon(0% 0%, 15% 0%, 100% 100%, 30% 100%)',
              background:
                'linear-gradient(135deg, rgba(251, 191, 36, 0.85) 0%, rgba(245, 158, 11, 0.4) 30%, rgba(217, 119, 6, 0.12) 65%, transparent 100%)',
            }}
          />
          {/* Secondary Soft Core Beam */}
          <div
            className="absolute top-0 left-0 w-2/3 h-full opacity-50 mix-blend-plus-lighter"
            style={{
              clipPath: 'polygon(0% 0%, 8% 0%, 75% 100%, 20% 100%)',
              background:
                'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(254, 240, 138, 0.45) 25%, transparent 75%)',
            }}
          />
        </motion.div>
      </div>

      {/* ============================================================== */}
      {/* 2. TOP-RIGHT SPOTLIGHT RIG: Electric Cyan & Ice Blue Beam       */}
      {/* ============================================================== */}
      <div className="absolute -top-10 -right-10 sm:-top-6 sm:-right-6 w-80 sm:w-[500px] h-[600px] sm:h-[800px] origin-top-right pointer-events-none">
        {/* Light Housing Fixture */}
        <div className="relative z-30 flex items-center justify-end gap-2 p-3">
          <div className="h-1.5 w-16 bg-gradient-to-l from-cyan-400/40 to-transparent" />
          <div className="w-14 h-14 rounded-full bg-gradient-to-bl from-zinc-800 via-zinc-900 to-black border-2 border-cyan-400/60 shadow-[0_0_25px_rgba(56,189,248,0.6)] flex items-center justify-center">
            {/* Projector Lens Core */}
            <div className="w-7 h-7 rounded-full bg-cyan-100 shadow-[0_0_20px_#a5f3fc,0_0_40px_#06b6d4] animate-pulse" />
          </div>
        </div>

        {/* Dynamic Volumetric Beam */}
        <motion.div
          style={{ rotate: trRotate, x: trTilt }}
          className="absolute top-10 right-10 w-[350px] sm:w-[550px] h-[600px] sm:h-[850px] origin-top-right pointer-events-none"
        >
          {/* Conical Light Beam Gradient */}
          <div
            className="w-full h-full opacity-60 mix-blend-screen"
            style={{
              clipPath: 'polygon(100% 0%, 85% 0%, 0% 100%, 70% 100%)',
              background:
                'linear-gradient(225deg, rgba(56, 189, 248, 0.85) 0%, rgba(14, 165, 233, 0.4) 30%, rgba(2, 132, 199, 0.12) 65%, transparent 100%)',
            }}
          />
          {/* Secondary Soft Core Beam */}
          <div
            className="absolute top-0 right-0 w-2/3 h-full opacity-50 mix-blend-plus-lighter"
            style={{
              clipPath: 'polygon(100% 0%, 92% 0%, 25% 100%, 80% 100%)',
              background:
                'linear-gradient(225deg, rgba(255, 255, 255, 0.95) 0%, rgba(186, 230, 253, 0.45) 25%, transparent 75%)',
            }}
          />
        </motion.div>
      </div>

      {/* ============================================================== */}
      {/* 3. BOTTOM-LEFT SPOTLIGHT RIG: Stadium Indigo & Electric Purple  */}
      {/* ============================================================== */}
      <div className="absolute -bottom-10 -left-10 sm:-bottom-6 sm:-left-6 w-80 sm:w-[500px] h-[600px] sm:h-[800px] origin-bottom-left pointer-events-none">
        {/* Light Housing Fixture */}
        <div className="absolute bottom-3 left-3 z-30 flex items-center gap-2">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-zinc-800 via-zinc-900 to-black border-2 border-indigo-400/60 shadow-[0_0_25px_rgba(99,102,241,0.6)] flex items-center justify-center">
            {/* Projector Lens Core */}
            <div className="w-7 h-7 rounded-full bg-indigo-200 shadow-[0_0_20px_#c7d2fe,0_0_40px_#6366f1] animate-pulse" />
          </div>
          <div className="h-1.5 w-16 bg-gradient-to-r from-indigo-400/40 to-transparent" />
        </div>

        {/* Dynamic Volumetric Beam */}
        <motion.div
          style={{ rotate: blRotate, x: blTilt }}
          className="absolute bottom-10 left-10 w-[350px] sm:w-[550px] h-[600px] sm:h-[850px] origin-bottom-left pointer-events-none"
        >
          {/* Conical Light Beam Gradient */}
          <div
            className="w-full h-full opacity-60 mix-blend-screen"
            style={{
              clipPath: 'polygon(0% 100%, 15% 100%, 100% 0%, 30% 0%)',
              background:
                'linear-gradient(45deg, rgba(99, 102, 241, 0.85) 0%, rgba(129, 140, 248, 0.4) 30%, rgba(79, 70, 229, 0.12) 65%, transparent 100%)',
            }}
          />
          {/* Secondary Soft Core Beam */}
          <div
            className="absolute bottom-0 left-0 w-2/3 h-full opacity-50 mix-blend-plus-lighter"
            style={{
              clipPath: 'polygon(0% 100%, 8% 100%, 75% 0%, 20% 0%)',
              background:
                'linear-gradient(45deg, rgba(255, 255, 255, 0.95) 0%, rgba(199, 210, 254, 0.45) 25%, transparent 75%)',
            }}
          />
        </motion.div>
      </div>

      {/* ============================================================== */}
      {/* 4. BOTTOM-RIGHT SPOTLIGHT RIG: Neon Magenta & Electric Violet   */}
      {/* ============================================================== */}
      <div className="absolute -bottom-10 -right-10 sm:-bottom-6 sm:-right-6 w-80 sm:w-[500px] h-[600px] sm:h-[800px] origin-bottom-right pointer-events-none">
        {/* Light Housing Fixture */}
        <div className="absolute bottom-3 right-3 z-30 flex items-center justify-end gap-2">
          <div className="h-1.5 w-16 bg-gradient-to-l from-pink-400/40 to-transparent" />
          <div className="w-14 h-14 rounded-full bg-gradient-to-tl from-zinc-800 via-zinc-900 to-black border-2 border-pink-400/60 shadow-[0_0_25px_rgba(236,72,153,0.6)] flex items-center justify-center">
            {/* Projector Lens Core */}
            <div className="w-7 h-7 rounded-full bg-pink-100 shadow-[0_0_20px_#fbcfe8,0_0_40px_#ec4899] animate-pulse" />
          </div>
        </div>

        {/* Dynamic Volumetric Beam */}
        <motion.div
          style={{ rotate: brRotate, x: brTilt }}
          className="absolute bottom-10 right-10 w-[350px] sm:w-[550px] h-[600px] sm:h-[850px] origin-bottom-right pointer-events-none"
        >
          {/* Conical Light Beam Gradient */}
          <div
            className="w-full h-full opacity-60 mix-blend-screen"
            style={{
              clipPath: 'polygon(100% 100%, 85% 100%, 0% 0%, 70% 0%)',
              background:
                'linear-gradient(315deg, rgba(236, 72, 153, 0.85) 0%, rgba(217, 70, 239, 0.4) 30%, rgba(168, 85, 247, 0.12) 65%, transparent 100%)',
            }}
          />
          {/* Secondary Soft Core Beam */}
          <div
            className="absolute bottom-0 right-0 w-2/3 h-full opacity-50 mix-blend-plus-lighter"
            style={{
              clipPath: 'polygon(100% 100%, 92% 100%, 25% 0%, 80% 0%)',
              background:
                'linear-gradient(315deg, rgba(255, 255, 255, 0.95) 0%, rgba(251, 207, 232, 0.45) 25%, transparent 75%)',
            }}
          />
        </motion.div>
      </div>

      {/* ============================================================== */}
      {/* 5. CENTRAL STAGE CONVERGENCE FOCAL GLOW                         */}
      {/* ============================================================== */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Converging intersection hotspot */}
        <motion.div
          style={{ x: springX, y: springY }}
          className="w-[300px] sm:w-[550px] h-[200px] sm:h-[350px] rounded-full blur-[90px] opacity-40 mix-blend-screen"
          animate={{
            scale: [0.95, 1.15, 0.95],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-full h-full bg-gradient-to-r from-amber-400 via-indigo-500 to-pink-500" />
        </motion.div>

        {/* Stadium stage lens flare horizontal shimmer */}
        <motion.div
          style={{ x: springX }}
          className="absolute w-[80vw] max-w-4xl h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-40 blur-[1px]"
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* ============================================================== */}
      {/* 6. CONCERT ARENA STAGE DECK FLOOR (PERSPECTIVE GRID)           */}
      {/* ============================================================== */}
      <div
        className="absolute bottom-0 inset-x-0 h-44 pointer-events-none opacity-25"
        style={{
          background:
            'linear-gradient(to top, rgba(99, 102, 241, 0.3) 0%, transparent 100%)',
          maskImage: 'linear-gradient(to top, black 20%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 20%, transparent 100%)',
        }}
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '40px 20px',
            transform: 'perspective(400px) rotateX(60deg)',
            transformOrigin: 'bottom center',
          }}
        />
      </div>
    </div>
  );
}
