'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { MaskedTextReveal } from '@/components/animations/MaskedTextReveal';

export function HeroSection() {
  return (
    <section 
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-black text-white px-4 pt-24 sm:pt-28 pb-16 selection:bg-orange-500 selection:text-white"
    >
      {/* Central Soft Contrast Shield */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_75%_65%_at_center,rgba(0,0,0,0.4)_0%,rgba(0,0,0,0.8)_100%)]" />
      
      {/* Seamless bottom transition into EventsPreview */}
      <div className="absolute inset-x-0 bottom-0 h-36 z-0 pointer-events-none bg-gradient-to-t from-black via-black/70 to-transparent" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto pt-16 sm:pt-20">
        {/* Campus & Festival Tag */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-6 rounded-none border border-orange-500/30 bg-black/60 backdrop-blur-sm text-orange-400 text-xs font-mono font-bold tracking-[0.22em] uppercase"
        >
          <span className="w-2 h-2 rounded-none bg-orange-500" />
          <span>Institute of Chemical Technology, Mumbai</span>
        </motion.div>

        {/* Official Stencil Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex flex-col items-center justify-center mb-5 select-none"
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
        
        {/* Concrete Hero Headline */}
        <div className="text-xl sm:text-2xl md:text-3xl text-slate-100 mb-3.5 font-semibold tracking-tight max-w-3xl">
          <MaskedTextReveal text="ICT Mumbai's Flagship Annual Cultural Arena" />
        </div>
        
        {/* Concrete Hero Subtext */}
        <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mb-10 font-normal leading-relaxed">
          Three days of headline concerts, high-octane inter-collegiate battles, and electrifying creative spectacles across Matunga campus.
        </p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <Link 
            href="/events"
            className="w-full sm:w-auto px-9 py-4 bg-orange-600 text-white font-bold tracking-wider hover:bg-orange-700 transition-colors text-xs sm:text-sm uppercase inline-flex items-center justify-center border border-orange-500"
          >
            EXPLORE EVENTS
          </Link>
          <Link 
            href="#events-section"
            className="w-full sm:w-auto px-9 py-4 border border-zinc-700 hover:border-zinc-500 bg-zinc-900/80 hover:bg-zinc-800 text-white font-bold tracking-wider transition-colors text-xs sm:text-sm uppercase inline-flex items-center justify-center backdrop-blur-sm"
          >
            21.0 LINEUP
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
