'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { MagneticWrapper } from '@/components/animations/MagneticWrapper';
import { MaskedTextReveal } from '@/components/animations/MaskedTextReveal';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX - innerWidth / 2) * 0.05);
    mouseY.set((clientY - innerHeight / 2) * 0.05);
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-[#030209] text-white px-4 pt-24 sm:pt-28 pb-16 selection:bg-amber-400 selection:text-black"
    >
      {/* Deep Obsidian Black Base */}
      <div className="absolute inset-0 z-0 bg-[#030209] pointer-events-none" />

      {/* Layer 1: Ambient Cosmic Festival Nebulas & Auroras */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Top-Center Indigo & Violet Nebula */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[90vw] max-w-[1100px] h-[650px] bg-gradient-to-b from-indigo-600/25 via-purple-700/15 to-transparent blur-[140px] rounded-full" />
        
        {/* Warm Golden Amber Cultural Pulse behind Center */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-[750px] h-[450px] bg-amber-500/10 blur-[130px] rounded-full" />

        {/* Ambient Cyan/Teal Glow on Left */}
        <div className="absolute top-1/2 -left-32 w-[45vw] max-w-[500px] h-[500px] bg-indigo-500/12 blur-[150px] rounded-full" />

        {/* Deep Magenta Glow on Right */}
        <div className="absolute top-1/3 -right-32 w-[45vw] max-w-[550px] h-[550px] bg-purple-600/12 blur-[150px] rounded-full" />
      </div>

      {/* Layer 2: Interactive Mouse Parallax Nebula (Desktop Only Effect) */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-35 blur-[120px] pointer-events-none hidden md:block"
        style={{
          background: 'radial-gradient(circle at 50% 40%, rgba(99,102,241,0.3) 0%, rgba(168,85,247,0.18) 35%, rgba(245,158,11,0.08) 65%, transparent 75%)',
          x: springX,
          y: springY,
        }}
      />

      {/* Layer 3: Subtle Micro Geometric Grid Texture */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_45%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Layer 4: Deep Peripheral Vignette & Contrast Shield */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(3,2,9,0.6)_65%,rgba(3,2,9,0.95)_100%)]" />
      <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-black/80 via-transparent to-black" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto pt-16 sm:pt-20">
        {/* Official Stencil Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex flex-col items-center justify-center mb-6 select-none"
        >
          <h1 className="font-stencil tracking-wider text-center">
            <span className="block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none bg-gradient-to-b from-white via-zinc-100 to-zinc-300 bg-clip-text text-transparent drop-shadow-[0_15px_40px_rgba(0,0,0,0.9)]">
              MANZAR
            </span>
            <span className="inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal tracking-widest bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] mt-2">
              21.0
            </span>
          </h1>
        </motion.div>
        
        <div className="text-xl sm:text-2xl md:text-3xl text-slate-100 mb-3 font-light tracking-wide max-w-2xl drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
          <MaskedTextReveal text="Where moments become memories." />
        </div>
        
        <p className="text-xs sm:text-sm text-slate-300 uppercase tracking-[0.3em] mb-12 font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          Institute of Chemical Technology, Mumbai
        </p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <MagneticWrapper>
            <Link 
              href="/events"
              className="w-full sm:w-auto px-9 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full font-bold tracking-wider shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/50 hover:scale-105 transition-all text-sm uppercase inline-block text-center"
              data-cursor="EXPLORE"
            >
              EXPLORE EVENTS
            </Link>
          </MagneticWrapper>
          <MagneticWrapper>
            <Link 
              href="#events-section"
              className="w-full sm:w-auto px-9 py-4 border border-white/30 hover:border-white/60 bg-black/40 text-white rounded-full font-bold tracking-wider hover:bg-black/60 transition-all text-sm uppercase inline-block text-center backdrop-blur-md"
              data-cursor="LINEUP"
            >
              21.0 LINEUP
            </Link>
          </MagneticWrapper>
        </motion.div>
      </div>

      <div className="absolute bottom-8 flex flex-col items-center text-slate-400 animate-bounce pointer-events-none">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
