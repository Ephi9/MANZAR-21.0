'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section 
      id="hero"
      className="relative w-full min-h-[720px] lg:min-h-[820px] xl:min-h-[860px] h-[100svh] max-h-[1020px] flex items-center overflow-hidden bg-[#08090C] text-white select-none"
      aria-label="MANZAR 21.0 Hero"
    >
      {/* 1. Primary Full-Width Concert Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <Image
          src="/assets/manzar21/hero-background.jpg"
          alt="MANZAR 21.0 Live Concert Arena"
          fill
          priority
          quality={92}
          sizes="100vw"
          className="object-cover object-[72%_center] sm:object-[76%_center] md:object-[80%_center] lg:object-[82%_center] xl:object-right select-none"
        />
      </div>

      {/* 2. Left-Side Readability Gradient Shield */}
      {/* Protects text legibility on left while keeping stage & performer vibrant on right */}
      <div 
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-t from-[#08090C] via-[#08090C]/85 via-55% to-[#08090C]/40 lg:bg-gradient-to-r lg:from-[#08090C] lg:via-[#08090C]/90 lg:via-42% lg:to-transparent lg:to-75%" 
      />

      {/* 3. Top Vignette (Soft dark foundation for floating navbar clearance) */}
      <div className="absolute inset-x-0 top-0 h-32 sm:h-36 z-[2] pointer-events-none bg-gradient-to-b from-black/85 via-black/40 to-transparent" />

      {/* 4. Bottom Vignette (Seamless continuation into subsequent dark sections) */}
      <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 z-[2] pointer-events-none bg-gradient-to-t from-[#08090C] via-[#08090C]/80 to-transparent" />

      {/* 5. Subtle Red/Pink Ambient Halo Behind Hero Branding */}
      <div 
        className="absolute top-1/3 left-6 sm:left-12 lg:left-24 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-[#FF007A]/12 blur-[140px] pointer-events-none z-[2]" 
        aria-hidden="true" 
      />

      {/* 6. Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 flex flex-col justify-center h-full">
        <div className="w-full lg:max-w-[560px] xl:max-w-[620px] flex flex-col items-start text-left space-y-6 sm:space-y-7">
          
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF3030] shadow-[0_0_8px_#FF3030] animate-pulse" />
              <span className="text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.2em] text-zinc-300">
                ICT MUMBAI’S FLAGSHIP ANNUAL CULTURAL FEST
              </span>
            </div>
          </motion.div>

          {/* Main Branding - Authentic Official MANZAR 21.0 Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[360px] sm:max-w-[460px] md:max-w-[540px] relative select-none"
          >
            <div className="relative w-full aspect-[935/140]">
              <Image
                src="/manzar-stencil-full.png"
                alt="MANZAR 21.0"
                fill
                priority
                className="object-contain object-left filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.95)] drop-shadow-[0_0_20px_rgba(255,48,48,0.22)]"
              />
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg md:text-xl text-[#C7C7CE] font-body leading-relaxed max-w-xl text-left font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
          >
            Three days of music, art, dance, literature and more. A celebration of creativity, culture and community at ICT Mumbai.
          </motion.p>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="pt-2 sm:pt-3 w-full sm:w-auto"
          >
            <Link
              href="/events"
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-4.5 rounded-xl bg-gradient-to-r from-[#FF3030] to-[#FF007A] text-white text-xs sm:text-sm font-extrabold uppercase tracking-widest transition-all duration-300 shadow-[0_4px_25px_rgba(255,0,122,0.35)] hover:shadow-[0_6px_35px_rgba(255,0,122,0.55)] hover:scale-[1.02] active:scale-[0.98] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF007A] focus:ring-offset-2 focus:ring-offset-black"
            >
              <span>EXPLORE EVENTS</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

        </div>
      </div>

      {/* Optional Minimal Scroll Cue */}
      <div 
        className="absolute bottom-6 sm:bottom-8 right-6 sm:right-10 lg:right-16 z-10 hidden sm:flex flex-col items-center gap-2 pointer-events-none opacity-60 hover:opacity-100 transition-opacity"
        aria-hidden="true"
      >
        <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">SCROLL</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/70 to-transparent animate-pulse" />
      </div>
    </section>
  );
}

export default HeroSection;
