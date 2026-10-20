'use client'

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

interface ParallaxSectionProps {
  children: React.ReactNode;
  speed?: number; // 1 = normal, 0.5 = half speed
  className?: string;
}

export default function ParallaxSection({ 
  children, 
  speed = 0.5, 
  className = '' 
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  
  const transformY = useTransform(y, (value) => {
    if (prefersReducedMotion) return '0%';
    const num = Number.parseFloat(value as string);
    const parallaxFactor = (1 - speed) * 100;
    return `${(num / 10) * parallaxFactor}%`;
  });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y: transformY }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}
