'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { HudCornerBrackets } from '@/components/animations/AaaMotionPrimitives';

export interface StatMetricItem {
  label: string;
  value: number;
  suffix?: string;
}

export function StatsGridAnimated({ items }: { items: StatMetricItem[] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 text-center">
      {items.map((stat, idx) => (
        <motion.div
          key={stat.label}
          initial={
            prefersReducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 16,
                  scale: 0.97,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{ once: true, amount: 'some' }}
          transition={{
            duration: 0.78,
            delay: idx * 0.09,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={
            prefersReducedMotion
              ? undefined
              : { y: -4, scale: 1.015, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }
          }
          className="group relative flex flex-col items-center justify-center space-y-2 p-6 sm:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-[#F5EDE0]/45 backdrop-blur-md overflow-hidden transition-colors duration-500"
        >
          <HudCornerBrackets colorClass="border-[#F5EDE0]/25 group-hover:border-[#F5EDE0]/65" size={10} />

          <div className="relative z-10 text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tighter flex items-center font-heading">
            <AnimatedCounter value={stat.value} />
            {stat.suffix && <span className="text-[#F5EDE0]">{stat.suffix}</span>}
          </div>

          <div className="relative z-10 text-xs sm:text-sm text-zinc-400 uppercase tracking-widest font-mono font-medium">
            {stat.label}
          </div>

          {/* Smooth Warm-White Bottom Accent */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 + idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
            className="h-[1.5px] w-12 bg-gradient-to-r from-transparent via-[#F5EDE0]/80 to-transparent rounded-full origin-center"
          />
        </motion.div>
      ))}
    </div>
  );
}
