'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';

/**
 * Silky Diagonal Wipe Route Transition Template.
 * Smooth GPU-composited clip-path curtain with soft warm-white edge sheen
 * (no growing ring or harsh strobe).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion || pathname === '/' || pathname === '/gallery') {
    return (
      <div className="w-full h-full flex flex-col flex-1">
        {children}
      </div>
    );
  }

  return (
    <div key={pathname} className="relative w-full h-full flex flex-col flex-1">
      {/* Silky Diagonal Wipe Curtain (non-blocking) */}
      <motion.div
        aria-hidden="true"
        initial={{
          opacity: 0.92,
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        }}
        animate={{
          opacity: 0,
          clipPath: 'polygon(100% 0, 100% 0, 88% 100%, 88% 100%)',
        }}
        transition={{
          duration: 0.56,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none fixed inset-0 z-90 overflow-hidden bg-black"
      >
        {/* Subtle Warm White Light Edge */}
        <motion.div
          initial={{ x: '-20%', opacity: 0.8 }}
          animate={{ x: '120%', opacity: 0 }}
          transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 -left-24 w-40 -skew-x-12 bg-linear-to-r from-transparent via-[#FFF9F0]/35 to-transparent blur-md"
        />
      </motion.div>

      {/* Main Route Viewport Reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 1.008 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full h-full flex flex-col flex-1 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
