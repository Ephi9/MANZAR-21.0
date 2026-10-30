'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';

/**
 * Fast, elastic page transition template.
 *
 * Uses a crisp, GPU-accelerated reveal with spring cubic-bezier easing.
 * Mounts the new page instantly with no blocking exit waits or blank flashes.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="w-full h-full flex flex-col flex-1">
        {children}
      </div>
    );
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.22,
        ease: [0.16, 1, 0.3, 1], // Ultra-smooth elastic ease-out
      }}
      className="w-full h-full flex flex-col flex-1 will-change-[opacity,transform]"
    >
      {children}
    </motion.div>
  );
}
