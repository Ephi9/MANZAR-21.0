'use client'

import React from 'react';
import { motion, useScroll } from 'framer-motion';

interface ScrollProgressProps {
  className?: string;
}

export default function ScrollProgress({ className = '' }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className={`fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-left z-50 ${className}`}
      style={{ scaleX: scrollYProgress }}
    />
  );
}
