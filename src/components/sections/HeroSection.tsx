'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { MagneticWrapper } from '@/components/animations/MagneticWrapper';
import { MaskedTextReveal } from '@/components/animations/MaskedTextReveal';
import dynamic from 'next/dynamic';

const ShaderDemo_ATC = dynamic(() => import('@/components/ui/atc-shader'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

export function HeroSection() {
  return (
    <section 
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-black text-white px-4 pt-24 sm:pt-28 pb-16"
    >
      {/* 100% Native Color & Resolution WebGL2 Raymarching Shader Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <ShaderDemo_ATC className="w-full h-full" height="100%" />
      </div>

      {/* Subtle Natural Edge Blends (Preserves 100% of Shader Vibrancy and High Definition) */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/80"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto pt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-black/60 text-xs font-semibold uppercase tracking-widest text-indigo-300 mb-8 backdrop-blur-md shadow-lg shadow-black/50"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          The Annual Cultural Festival
        </motion.div>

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
