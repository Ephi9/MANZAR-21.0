'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface DynamicFocusLightProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

export function DynamicFocusLight({ springX, springY }: DynamicFocusLightProps) {
  // Gentle focal parallax tracking cursor
  const lightX = useTransform(springX, [-30, 30], [-25, 25]);
  const lightY = useTransform(springY, [-30, 30], [-15, 15]);
  const beamAngle = useTransform(springX, [-30, 30], [-5, 5]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* 1. Overhead Stage Projector Source Glow */}
      <motion.div
        style={{ x: lightX }}
        className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-36 rounded-full blur-[50px] opacity-70"
        animate={{
          background: [
            'radial-gradient(circle, rgba(251,191,36,0.8) 0%, rgba(99,102,241,0.5) 60%, transparent 100%)',
            'radial-gradient(circle, rgba(236,72,153,0.8) 0%, rgba(168,85,247,0.5) 60%, transparent 100%)',
            'radial-gradient(circle, rgba(56,189,248,0.8) 0%, rgba(99,102,241,0.5) 60%, transparent 100%)',
            'radial-gradient(circle, rgba(251,191,36,0.8) 0%, rgba(236,72,153,0.5) 60%, transparent 100%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* 2. Volumetric Focusing Light Cone aimed directly onto MANZAR Logo */}
      <motion.div
        style={{
          x: lightX,
          rotateZ: beamAngle,
          originX: '50%',
          originY: '0%',
        }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[85vw] max-w-4xl h-[700px] pointer-events-none"
      >
        <motion.div
          className="w-full h-full opacity-45 mix-blend-screen"
          style={{
            clipPath: 'polygon(35% 0%, 65% 0%, 95% 100%, 5% 100%)',
          }}
          animate={{
            background: [
              'linear-gradient(180deg, rgba(251,191,36,0.6) 0%, rgba(99,102,241,0.3) 45%, rgba(168,85,247,0.05) 85%, transparent 100%)',
              'linear-gradient(180deg, rgba(236,72,153,0.6) 0%, rgba(168,85,247,0.3) 45%, rgba(56,189,248,0.05) 85%, transparent 100%)',
              'linear-gradient(180deg, rgba(56,189,248,0.6) 0%, rgba(99,102,241,0.3) 45%, rgba(251,191,36,0.05) 85%, transparent 100%)',
              'linear-gradient(180deg, rgba(251,191,36,0.6) 0%, rgba(99,102,241,0.3) 45%, rgba(168,85,247,0.05) 85%, transparent 100%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* 3. Concentrated Center Spot Hotspot directly illuminating the MANZAR Logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          style={{ x: lightX, y: lightY }}
          className="w-[450px] sm:w-[650px] h-[250px] sm:h-[350px] rounded-full blur-[80px] pointer-events-none"
          animate={{
            background: [
              'radial-gradient(ellipse at center, rgba(251,191,36,0.35) 0%, rgba(99,102,241,0.25) 45%, transparent 75%)',
              'radial-gradient(ellipse at center, rgba(236,72,153,0.35) 0%, rgba(168,85,247,0.25) 45%, transparent 75%)',
              'radial-gradient(ellipse at center, rgba(56,189,248,0.35) 0%, rgba(99,102,241,0.25) 45%, transparent 75%)',
              'radial-gradient(ellipse at center, rgba(251,191,36,0.35) 0%, rgba(236,72,153,0.25) 45%, transparent 75%)',
            ],
            scale: [0.95, 1.08, 0.95],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
}
