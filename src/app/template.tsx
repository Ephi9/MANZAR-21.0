'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';

/**
 * Page transition template.
 *
 * Uses a gentle opacity + translateY entrance for each new route.
 * NO AnimatePresence mode="wait" — that blocks rendering until the
 * exit animation completes, causing a pitch-black gap on dark-bg sites.
 * Instead we mount the new page immediately with a fast reveal.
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
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        ease: [0.25, 0.1, 0.25, 1], // CSS ease equivalent — snappy
      }}
      className="w-full h-full flex flex-col flex-1"
    >
      {children}
    </motion.div>
  );
}
