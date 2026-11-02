'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';

/**
 * Butter-smooth, zero-jank page transition template.
 *
 * Uses a clean GPU-accelerated opacity cross-fade.
 * Eliminates root-level vertical shifts (y transforms) to prevent scroll jump
 * and composite tile invalidation during navigation.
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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1], // Smooth Apple-style cubic-bezier
      }}
      className="w-full h-full flex flex-col flex-1 transform-gpu will-change-[opacity]"
    >
      {children}
    </motion.div>
  );
}
