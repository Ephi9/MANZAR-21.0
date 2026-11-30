'use client';

import React from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

interface ScrollProgressProps {
  className?: string;
}

export default function ScrollProgress({ className = '' }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 34,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 h-[2.5px] bg-linear-to-r from-white/75 via-[#F5EDE0] to-amber-100/80 origin-left z-50 shadow-[0_0_12px_rgba(255,248,236,0.4)] ${className}`}
      style={{ scaleX: smoothProgress }}
    />
  );
}
