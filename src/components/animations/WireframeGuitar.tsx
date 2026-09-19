'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface WireframeGuitarProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

export function WireframeGuitar({ springX, springY }: WireframeGuitarProps) {
  // 3D Parallax Tilt based on cursor
  const rotateY = useTransform(springX, [-60, 60], [-25, 25]);
  const rotateX = useTransform(springY, [-60, 60], [20, -20]);
  const translateX = useTransform(springX, [-60, 60], [-15, 15]);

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
        y: [-10, 10, -10],
        rotateZ: [-28, -20, -28],
      }}
      transition={{
        y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        rotateZ: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="relative w-32 sm:w-36 md:w-40 lg:w-44 aspect-[1/2] pointer-events-none select-none drop-shadow-[0_0_20px_rgba(99,102,241,0.35)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="guitarNeon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#818cf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.7" />
          </linearGradient>

          <linearGradient id="stringGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.9" />
          </linearGradient>

          <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient Acoustic / Sound Wave Pulse Rings */}
        <circle cx="100" cy="270" r="50" stroke="#818cf8" strokeWidth="0.8" strokeDasharray="4 4" opacity="0.3" className="animate-pulse" />
        <circle cx="100" cy="270" r="75" stroke="#ec4899" strokeWidth="0.6" strokeDasharray="3 6" opacity="0.2" />

        {/* GUITAR BODY - Wireframe Outer Contours */}
        <path
          d="M70 200 C50 205, 30 220, 25 250 C20 280, 35 320, 55 350 C75 380, 125 380, 145 350 C165 320, 180 280, 175 250 C170 220, 150 205, 130 200 C140 170, 155 140, 140 120 C130 110, 120 125, 115 140 L85 140 C80 125, 70 110, 60 120 C45 140, 60 170, 70 200 Z"
          stroke="url(#guitarNeon)"
          strokeWidth="1.8"
          filter="url(#neonGlow)"
        />

        {/* Body Inner Wireframe Facets & Contour Ribs */}
        <path d="M40 260 C60 250, 140 250, 160 260" stroke="#818cf8" strokeWidth="0.8" opacity="0.4" />
        <path d="M45 290 C65 280, 135 280, 155 290" stroke="#818cf8" strokeWidth="0.8" opacity="0.4" />
        <path d="M55 320 C75 310, 125 310, 145 320" stroke="#818cf8" strokeWidth="0.8" opacity="0.4" />

        {/* Sound Hole / Pickguard Wireframe */}
        <ellipse cx="100" cy="235" rx="22" ry="22" stroke="#38bdf8" strokeWidth="1.2" opacity="0.8" />
        <ellipse cx="100" cy="235" rx="15" ry="15" stroke="#818cf8" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.6" />

        {/* Bridge & Saddle */}
        <rect x="75" y="300" width="50" height="12" rx="2" stroke="#f59e0b" strokeWidth="1.2" fill="#f59e0b" fillOpacity="0.1" />
        <circle cx="83" cy="306" r="1.5" fill="#f59e0b" />
        <circle cx="90" cy="306" r="1.5" fill="#f59e0b" />
        <circle cx="97" cy="306" r="1.5" fill="#f59e0b" />
        <circle cx="104" cy="306" r="1.5" fill="#f59e0b" />
        <circle cx="111" cy="306" r="1.5" fill="#f59e0b" />
        <circle cx="118" cy="306" r="1.5" fill="#f59e0b" />

        {/* GUITAR NECK & FRETBOARD */}
        <rect x="91" y="40" width="18" height="180" stroke="url(#guitarNeon)" strokeWidth="1.5" />
        {/* Frets */}
        {[55, 70, 85, 100, 115, 130, 145, 160, 175, 190, 205].map((y) => (
          <line key={`fret-${y}`} x1="91" y1={y} x2="109" y2={y} stroke="#38bdf8" strokeWidth="0.9" opacity="0.7" />
        ))}
        {/* Fret Markers */}
        <circle cx="100" cy="85" r="1.5" fill="#ec4899" opacity="0.8" />
        <circle cx="100" cy="130" r="1.5" fill="#ec4899" opacity="0.8" />
        <circle cx="97" cy="190" r="1.2" fill="#ec4899" opacity="0.8" />
        <circle cx="103" cy="190" r="1.2" fill="#ec4899" opacity="0.8" />

        {/* HEADSTOCK & TUNERS */}
        <path
          d="M91 40 L85 10 L100 5 L115 10 L109 40 Z"
          stroke="url(#guitarNeon)"
          strokeWidth="1.5"
          filter="url(#neonGlow)"
        />
        {/* Tuning Pegs */}
        <line x1="77" y1="15" x2="87" y2="17" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="76" cy="15" r="2.5" stroke="#f59e0b" strokeWidth="1" />
        <line x1="77" y1="25" x2="88" y2="26" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="76" cy="25" r="2.5" stroke="#f59e0b" strokeWidth="1" />
        <line x1="77" y1="35" x2="89" y2="35" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="76" cy="35" r="2.5" stroke="#f59e0b" strokeWidth="1" />

        <line x1="123" y1="15" x2="113" y2="17" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="124" cy="15" r="2.5" stroke="#f59e0b" strokeWidth="1" />
        <line x1="123" y1="25" x2="112" y2="26" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="124" cy="25" r="2.5" stroke="#f59e0b" strokeWidth="1" />
        <line x1="123" y1="35" x2="111" y2="35" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="124" cy="35" r="2.5" stroke="#f59e0b" strokeWidth="1" />

        {/* 6 STRINGS */}
        <line x1="93" y1="20" x2="83" y2="300" stroke="url(#stringGlow)" strokeWidth="0.8" opacity="0.9" />
        <line x1="96" y1="20" x2="90" y2="300" stroke="url(#stringGlow)" strokeWidth="0.8" opacity="0.9" />
        <line x1="99" y1="20" x2="97" y2="300" stroke="url(#stringGlow)" strokeWidth="0.8" opacity="0.9" />
        <line x1="101" y1="20" x2="104" y2="300" stroke="url(#stringGlow)" strokeWidth="0.8" opacity="0.9" />
        <line x1="104" y1="20" x2="111" y2="300" stroke="url(#stringGlow)" strokeWidth="0.8" opacity="0.9" />
        <line x1="107" y1="20" x2="118" y2="300" stroke="url(#stringGlow)" strokeWidth="0.8" opacity="0.9" />

        {/* Volume & Tone Knobs */}
        <circle cx="135" cy="315" r="4.5" stroke="#ec4899" strokeWidth="1.2" fill="#ec4899" fillOpacity="0.2" />
        <circle cx="145" cy="335" r="4.5" stroke="#ec4899" strokeWidth="1.2" fill="#ec4899" fillOpacity="0.2" />
      </svg>
    </motion.div>
  );
}
