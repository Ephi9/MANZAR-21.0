'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface WireframeDrumsProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

export function WireframeDrums({ springX, springY }: WireframeDrumsProps) {
  // 3D Isometric Tilt based on cursor
  const rotateY = useTransform(springX, [-60, 60], [-30, 15]);
  const rotateX = useTransform(springY, [-60, 60], [25, -15]);
  const translateX = useTransform(springX, [-60, 60], [-10, 10]);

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
        rotateZ: [-4, 4, -4],
      }}
      transition={{
        y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
        rotateZ: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="relative w-40 sm:w-48 md:w-56 lg:w-64 aspect-[1.1/1] pointer-events-none select-none drop-shadow-[0_0_20px_rgba(245,158,11,0.35)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="drumNeon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#ec4899" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
          </linearGradient>

          <filter id="drumGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient Sound / Shockwave Rings */}
        <ellipse cx="110" cy="115" rx="55" ry="30" stroke="#06b6d4" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.3" className="animate-ping" />

        {/* BASS DRUM (Center / Lower, 3D Elliptical Rim) */}
        {/* Back Rim */}
        <ellipse cx="110" cy="100" rx="42" ry="24" stroke="url(#drumNeon)" strokeWidth="1.2" opacity="0.4" strokeDasharray="2 2" />
        {/* Cylinder Body Lines */}
        <line x1="68" y1="100" x2="68" y2="135" stroke="url(#drumNeon)" strokeWidth="1.6" />
        <line x1="152" y1="100" x2="152" y2="135" stroke="url(#drumNeon)" strokeWidth="1.6" />
        {/* Front Resonant Head */}
        <ellipse cx="110" cy="135" rx="42" ry="24" stroke="url(#drumNeon)" strokeWidth="2" filter="url(#drumGlow)" fill="#f59e0b" fillOpacity="0.05" />
        <ellipse cx="110" cy="135" rx="30" ry="16" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.6" />
        {/* Bass Drum Logo Accent */}
        <circle cx="110" cy="135" r="4" fill="#06b6d4" opacity="0.8" />

        {/* Bass Drum Legs / Spurs */}
        <line x1="72" y1="140" x2="52" y2="175" stroke="#f59e0b" strokeWidth="1.6" />
        <circle cx="50" cy="177" r="2.5" fill="#f59e0b" />
        <line x1="148" y1="140" x2="168" y2="175" stroke="#f59e0b" strokeWidth="1.6" />
        <circle cx="170" cy="177" r="2.5" fill="#f59e0b" />

        {/* MOUNTED TOM 1 (Upper Left) */}
        <ellipse cx="80" cy="55" rx="22" ry="12" stroke="url(#drumNeon)" strokeWidth="1.6" filter="url(#drumGlow)" />
        <line x1="58" y1="55" x2="58" y2="75" stroke="#ec4899" strokeWidth="1.2" />
        <line x1="102" y1="55" x2="102" y2="75" stroke="#ec4899" strokeWidth="1.2" />
        <ellipse cx="80" cy="75" rx="22" ry="12" stroke="#ec4899" strokeWidth="1.2" opacity="0.7" />
        {/* Mounting Arm */}
        <line x1="88" y1="80" x2="98" y2="105" stroke="#f59e0b" strokeWidth="1.4" />

        {/* MOUNTED TOM 2 (Upper Right) */}
        <ellipse cx="138" cy="52" rx="24" ry="13" stroke="url(#drumNeon)" strokeWidth="1.6" filter="url(#drumGlow)" />
        <line x1="114" y1="52" x2="114" y2="74" stroke="#ec4899" strokeWidth="1.2" />
        <line x1="162" y1="52" x2="162" y2="74" stroke="#ec4899" strokeWidth="1.2" />
        <ellipse cx="138" cy="74" rx="24" ry="13" stroke="#ec4899" strokeWidth="1.2" opacity="0.7" />
        {/* Mounting Arm */}
        <line x1="130" y1="78" x2="122" y2="105" stroke="#f59e0b" strokeWidth="1.4" />

        {/* HI-HAT CYMBAL (Far Left, Angled) */}
        <ellipse cx="36" cy="70" rx="26" ry="7" transform="rotate(-15 36 70)" stroke="#06b6d4" strokeWidth="1.8" filter="url(#drumGlow)" />
        <ellipse cx="36" cy="74" rx="26" ry="7" transform="rotate(-15 36 74)" stroke="#06b6d4" strokeWidth="1.2" opacity="0.6" />
        {/* Hi-hat Stand */}
        <line x1="36" y1="75" x2="36" y2="175" stroke="#06b6d4" strokeWidth="1.4" />
        <line x1="36" y1="155" x2="18" y2="185" stroke="#06b6d4" strokeWidth="1.2" />
        <line x1="36" y1="155" x2="52" y2="185" stroke="#06b6d4" strokeWidth="1.2" />

        {/* CRASH / RIDE CYMBAL (Far Right, Elevated) */}
        <ellipse cx="182" cy="42" rx="30" ry="8" transform="rotate(18 182 42)" stroke="#f59e0b" strokeWidth="1.8" filter="url(#drumGlow)" />
        <circle cx="182" cy="42" r="3" fill="#f59e0b" />
        {/* Boom Stand */}
        <line x1="182" y1="45" x2="175" y2="90" stroke="#f59e0b" strokeWidth="1.4" />
        <line x1="175" y1="90" x2="175" y2="175" stroke="#f59e0b" strokeWidth="1.4" />
        <line x1="175" y1="155" x2="195" y2="185" stroke="#f59e0b" strokeWidth="1.2" />

        {/* CROSSING DRUMSTICKS IN MID-AIR (Ready to strike) */}
        <line x1="60" y1="35" x2="115" y2="70" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />
        <circle cx="115" cy="70" r="2" fill="#ffffff" />

        <line x1="155" y1="30" x2="105" y2="68" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />
        <circle cx="105" cy="68" r="2" fill="#ffffff" />
      </svg>
    </motion.div>
  );
}
