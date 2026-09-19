'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface WireframeSaxophoneProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

export function WireframeSaxophone({ springX, springY }: WireframeSaxophoneProps) {
  // 3D Parallax Tilt based on cursor
  const rotateY = useTransform(springX, [-60, 60], [25, -25]);
  const rotateX = useTransform(springY, [-60, 60], [-20, 20]);
  const translateX = useTransform(springX, [-60, 60], [12, -12]);

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        x: translateX,
        perspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      animate={{
        y: [10, -12, 10],
        rotateZ: [8, 16, 8],
      }}
      transition={{
        y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
        rotateZ: { duration: 8.5, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="relative w-36 sm:w-44 md:w-52 lg:w-60 aspect-[1/1.6] pointer-events-none select-none drop-shadow-[0_0_20px_rgba(16,185,129,0.35)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="saxNeon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.8" />
          </linearGradient>

          <filter id="saxGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient Melody Wave Arcs emitting from the bell */}
        <path d="M120 180 Q150 160 170 190" stroke="#34d399" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" className="animate-pulse" />
        <path d="M130 165 Q170 140 190 180" stroke="#38bdf8" strokeWidth="0.6" strokeDasharray="4 4" opacity="0.3" />

        {/* MOUTHPIECE & NECK (Top Curved Hook) */}
        {/* Mouthpiece */}
        <rect x="40" y="25" width="16" height="8" rx="2" transform="rotate(-30 40 25)" stroke="#f59e0b" strokeWidth="1.4" fill="#f59e0b" fillOpacity="0.2" />
        {/* Neck Curve */}
        <path
          d="M48 30 C58 35, 75 42, 82 60 C86 70, 85 85, 82 100"
          stroke="url(#saxNeon)"
          strokeWidth="2.2"
          filter="url(#saxGlow)"
        />
        {/* Octave Key */}
        <path d="M52 38 C62 42, 70 50, 74 65" stroke="#f59e0b" strokeWidth="1" opacity="0.8" />

        {/* MAIN BODY TUBE (Conical descending tube) */}
        <path
          d="M82 100 L76 220 C74 250, 85 285, 110 295 C135 305, 160 280, 165 240 L168 200"
          stroke="url(#saxNeon)"
          strokeWidth="2.4"
          filter="url(#saxGlow)"
        />

        {/* Inner Contour Lines of the U-Bend */}
        <path
          d="M92 100 L88 215 C86 235, 94 265, 112 272 C128 278, 145 260, 150 230 L152 200"
          stroke="url(#saxNeon)"
          strokeWidth="1.6"
          opacity="0.6"
        />

        {/* FLARING BELL (Iconic Saxophone Horn) */}
        <path
          d="M152 200 C154 185, 142 165, 120 168 C100 170, 95 190, 102 210 C108 225, 125 235, 145 230"
          stroke="url(#saxNeon)"
          strokeWidth="2"
          fill="#34d399"
          fillOpacity="0.08"
          filter="url(#saxGlow)"
        />
        {/* Bell Lip Rim */}
        <ellipse cx="128" cy="185" rx="20" ry="12" transform="rotate(-15 128 185)" stroke="#34d399" strokeWidth="1.8" filter="url(#saxGlow)" />

        {/* KEY CUPS & RODS (Along the body tube) */}
        {/* Key Rod */}
        <line x1="72" y1="105" x2="68" y2="210" stroke="#f59e0b" strokeWidth="1.4" opacity="0.7" />
        
        {/* Pearl Key Buttons */}
        <circle cx="79" cy="115" r="3.5" stroke="#f59e0b" strokeWidth="1.2" fill="#34d399" fillOpacity="0.3" />
        <circle cx="78" cy="130" r="3.5" stroke="#f59e0b" strokeWidth="1.2" fill="#34d399" fillOpacity="0.3" />
        <circle cx="76" cy="145" r="3.5" stroke="#f59e0b" strokeWidth="1.2" fill="#34d399" fillOpacity="0.3" />
        <circle cx="75" cy="165" r="3.5" stroke="#f59e0b" strokeWidth="1.2" fill="#34d399" fillOpacity="0.3" />
        <circle cx="74" cy="180" r="3.5" stroke="#f59e0b" strokeWidth="1.2" fill="#34d399" fillOpacity="0.3" />
        <circle cx="73" cy="195" r="3.5" stroke="#f59e0b" strokeWidth="1.2" fill="#34d399" fillOpacity="0.3" />

        {/* Low Key Guards on the Bow */}
        <path d="M125 285 Q135 295 145 275" stroke="#f59e0b" strokeWidth="1.2" opacity="0.6" />
        <path d="M135 270 Q145 280 155 260" stroke="#f59e0b" strokeWidth="1.2" opacity="0.6" />
      </svg>
    </motion.div>
  );
}
