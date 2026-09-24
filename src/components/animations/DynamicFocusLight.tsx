'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface DynamicFocusLightProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

export function DynamicFocusLight({ springX, springY }: DynamicFocusLightProps) {
  // Gentle focal parallax tracking cursor from top-left corner
  const beamAngle = useTransform(springX, [-30, 30], [33, 41]);
  const beamShiftX = useTransform(springX, [-30, 30], [-15, 15]);
  const beamShiftY = useTransform(springY, [-30, 30], [-10, 10]);

  // Subtle fixture wobble tracking cursor
  const fixtureRot = useTransform(springX, [-30, 30], [36, 40]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* ============================================================== */}
      {/* 1. CORNER STAGE SPOTLIGHT FIXTURE & APERTURE (TOP-LEFT)       */}
      {/* ============================================================== */}
      <div className="absolute -top-4 -left-4 sm:top-2 sm:left-4 z-20">
        {/* Truss Mounting Bracket */}
        <div className="w-16 h-2 bg-gradient-to-r from-zinc-700 via-zinc-800 to-zinc-900 rounded-sm shadow-md" />
        
        {/* Spotlight Canister Housing */}
        <motion.div
          style={{ rotate: fixtureRot, originX: '20%', originY: '20%' }}
          className="relative w-20 h-28 -mt-1 ml-2"
        >
          {/* Metal Casing */}
          <div className="w-14 h-20 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-950 rounded-b-xl border border-zinc-700/60 shadow-2xl relative overflow-hidden">
            {/* Heat cooling fins */}
            <div className="absolute inset-x-1 top-2 flex flex-col gap-1.5 opacity-40">
              <div className="h-0.5 bg-zinc-600 rounded" />
              <div className="h-0.5 bg-zinc-600 rounded" />
              <div className="h-0.5 bg-zinc-600 rounded" />
            </div>

            {/* Glowing Lens Ring at mouth of canister */}
            <motion.div
              className="absolute bottom-0 inset-x-0 h-4 rounded-b-xl"
              animate={{
                background: [
                  'linear-gradient(to bottom, transparent, rgba(251,191,36,0.9))',
                  'linear-gradient(to bottom, transparent, rgba(129,140,248,0.9))',
                  'linear-gradient(to bottom, transparent, rgba(236,72,153,0.9))',
                  'linear-gradient(to bottom, transparent, rgba(56,189,248,0.9))',
                  'linear-gradient(to bottom, transparent, rgba(251,191,36,0.9))',
                ],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          {/* Intense Lens Flare Core */}
          <motion.div
            className="absolute -bottom-2 left-2 w-10 h-10 rounded-full blur-[6px]"
            animate={{
              background: [
                'radial-gradient(circle, #ffffff 30%, #fbbf24 70%, transparent 100%)',
                'radial-gradient(circle, #ffffff 30%, #818cf8 70%, transparent 100%)',
                'radial-gradient(circle, #ffffff 30%, #ec4899 70%, transparent 100%)',
                'radial-gradient(circle, #ffffff 30%, #38bdf8 70%, transparent 100%)',
                'radial-gradient(circle, #ffffff 30%, #fbbf24 70%, transparent 100%)',
              ],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Anamorphic Horizontal Flare Streak */}
          <motion.div
            className="absolute -bottom-1 -left-20 w-48 h-[2px] blur-[1px] opacity-80"
            animate={{
              background: [
                'linear-gradient(90deg, transparent 0%, #fbbf24 50%, transparent 100%)',
                'linear-gradient(90deg, transparent 0%, #818cf8 50%, transparent 100%)',
                'linear-gradient(90deg, transparent 0%, #ec4899 50%, transparent 100%)',
                'linear-gradient(90deg, transparent 0%, #38bdf8 50%, transparent 100%)',
                'linear-gradient(90deg, transparent 0%, #fbbf24 50%, transparent 100%)',
              ],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      {/* ============================================================== */}
      {/* 2. VOLUMETRIC DIAGONAL SPOTLIGHT BEAM PROJECTING FROM CORNER   */}
      {/* ============================================================== */}
      <motion.div
        style={{
          rotate: beamAngle,
          originX: '0%',
          originY: '0%',
          x: beamShiftX,
          y: beamShiftY,
        }}
        className="absolute -top-10 -left-10 w-[140vw] max-w-[1600px] h-[1000px] pointer-events-none select-none"
      >
        {/* Core High-Density Volumetric Cone */}
        <motion.div
          className="w-full h-full mix-blend-screen opacity-50"
          style={{
            clipPath: 'polygon(0% 0%, 1.5% 0%, 65% 100%, 8% 100%)',
          }}
          animate={{
            background: [
              'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(251,191,36,0.65) 15%, rgba(99,102,241,0.25) 50%, transparent 85%)',
              'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(129,140,248,0.65) 15%, rgba(168,85,247,0.25) 50%, transparent 85%)',
              'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(236,72,153,0.65) 15%, rgba(56,189,248,0.25) 50%, transparent 85%)',
              'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(56,189,248,0.65) 15%, rgba(251,191,36,0.25) 50%, transparent 85%)',
              'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(251,191,36,0.65) 15%, rgba(99,102,241,0.25) 50%, transparent 85%)',
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Soft Outer Atmospheric Falloff Cone */}
        <motion.div
          className="absolute inset-0 w-full h-full mix-blend-screen opacity-30 blur-[25px]"
          style={{
            clipPath: 'polygon(0% 0%, 3% 0%, 75% 100%, 0% 100%)',
          }}
          animate={{
            background: [
              'linear-gradient(135deg, rgba(251,191,36,0.8) 0%, rgba(99,102,241,0.4) 35%, rgba(168,85,247,0.1) 75%, transparent 100%)',
              'linear-gradient(135deg, rgba(129,140,248,0.8) 0%, rgba(236,72,153,0.4) 35%, rgba(56,189,248,0.1) 75%, transparent 100%)',
              'linear-gradient(135deg, rgba(236,72,153,0.8) 0%, rgba(56,189,248,0.4) 35%, rgba(251,191,36,0.1) 75%, transparent 100%)',
              'linear-gradient(135deg, rgba(56,189,248,0.8) 0%, rgba(251,191,36,0.4) 35%, rgba(99,102,241,0.1) 75%, transparent 100%)',
              'linear-gradient(135deg, rgba(251,191,36,0.8) 0%, rgba(99,102,241,0.4) 35%, rgba(168,85,247,0.1) 75%, transparent 100%)',
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* ============================================================== */}
      {/* 3. ILLUMINATION POOL TARGETING THE MANZAR LOGO CENTER          */}
      {/* ============================================================== */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          style={{ x: beamShiftX, y: beamShiftY }}
          className="w-[500px] sm:w-[750px] h-[300px] sm:h-[420px] rounded-full blur-[90px] pointer-events-none opacity-40 mix-blend-screen"
          animate={{
            background: [
              'radial-gradient(ellipse at 40% 40%, rgba(251,191,36,0.4) 0%, rgba(99,102,241,0.25) 50%, transparent 75%)',
              'radial-gradient(ellipse at 40% 40%, rgba(129,140,248,0.4) 0%, rgba(236,72,153,0.25) 50%, transparent 75%)',
              'radial-gradient(ellipse at 40% 40%, rgba(236,72,153,0.4) 0%, rgba(56,189,248,0.25) 50%, transparent 75%)',
              'radial-gradient(ellipse at 40% 40%, rgba(56,189,248,0.4) 0%, rgba(251,191,36,0.25) 50%, transparent 75%)',
              'radial-gradient(ellipse at 40% 40%, rgba(251,191,36,0.4) 0%, rgba(99,102,241,0.25) 50%, transparent 75%)',
            ],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* ============================================================== */}
      {/* 4. SUSPENDED DUST MOTES FLOATING IN THE CORNER BEAM           */}
      {/* ============================================================== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-60">
        {[
          { top: '15%', left: '18%', size: 3, delay: 0 },
          { top: '22%', left: '26%', size: 2, delay: 1.5 },
          { top: '30%', left: '33%', size: 3.5, delay: 0.8 },
          { top: '38%', left: '42%', size: 2.5, delay: 2.2 },
          { top: '45%', left: '50%', size: 3, delay: 3.1 },
          { top: '28%', left: '22%', size: 2, delay: 2.7 },
          { top: '48%', left: '55%', size: 2.5, delay: 1.1 },
          { top: '35%', left: '38%', size: 4, delay: 0.4 },
        ].map((mote, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white blur-[0.5px]"
            style={{
              top: mote.top,
              left: mote.left,
              width: mote.size,
              height: mote.size,
            }}
            animate={{
              y: [-12, 12, -12],
              x: [-8, 8, -8],
              opacity: [0.2, 0.85, 0.2],
            }}
            transition={{
              duration: 5 + i * 0.7,
              repeat: Infinity,
              delay: mote.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </div>
  );
}
