'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      // Gentle cinematic speed calibration for extra smoothness
      videoRef.current.playbackRate = 0.95;
      videoRef.current.play().catch(() => {
        // Handled silently if browser power-save mode prevents autoplay
      });
    }
  }, []);

  return (
    <section 
      id="hero"
      className="relative w-full min-h-[580px] sm:min-h-[660px] lg:min-h-[820px] xl:min-h-[860px] h-[100svh] max-h-[1080px] flex items-center overflow-hidden bg-[#08090C] text-white select-none"
      aria-label="MANZAR 21.0 Hero"
    >
      {/* 1. Cinematic Full-Width 1080p Video Background with Max Scaling & Smooth Seamless Loop */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/assets/manzar21/hero-background.jpg"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.04] transform-gpu will-change-transform select-none opacity-85 transition-opacity duration-1000 filter brightness-[0.92] contrast-[1.08] saturate-[1.12]"
        >
          <source src="/assets/manzar21/hero-video.mp4" type="video/mp4" />
          {/* Static fallback if video cannot play */}
          <Image
            src="/assets/manzar21/hero-background.jpg"
            alt="MANZAR 21.0 Live Concert Arena"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-center select-none"
          />
        </video>
        {/* Cinematic atmospheric depth overlay */}
        <div className="absolute inset-0 bg-[#08090C]/25 pointer-events-none" />
      </div>

      {/* 2. Left-Side Readability Gradient Shield */}
      {/* Protects text legibility on left while keeping visuals vibrant across the screen */}
      <div 
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-t from-[#08090C] via-[#08090C]/85 via-55% to-[#08090C]/40 lg:bg-gradient-to-r lg:from-[#08090C] lg:via-[#08090C]/85 lg:via-45% lg:to-transparent lg:to-75%" 
      />

      {/* 3. Top Vignette (Soft dark foundation for floating navbar clearance) */}
      <div className="absolute inset-x-0 top-0 h-32 sm:h-36 z-[2] pointer-events-none bg-gradient-to-b from-black/85 via-black/40 to-transparent" />

      {/* 4. Bottom Vignette (Seamless continuation into subsequent dark sections) */}
      <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 z-[2] pointer-events-none bg-gradient-to-t from-[#08090C] via-[#08090C]/80 to-transparent" />

      {/* 5. Subtle Warm Amber Ambient Halo Behind Hero Branding */}
      <div 
        className="absolute top-1/3 left-6 sm:left-12 lg:left-24 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-amber-500/12 blur-[140px] pointer-events-none z-[2]" 
        aria-hidden="true" 
      />

      {/* 6. Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pt-24 sm:pt-28 md:pt-36 pb-12 sm:pb-20 flex flex-col justify-center h-full">
        <div className="w-full lg:max-w-[560px] xl:max-w-[620px] flex flex-col items-start text-left space-y-6 sm:space-y-7">
          
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF3030] shadow-[0_0_8px_#FF3030] animate-pulse" />
              <span className="text-[9px] xs:text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider sm:tracking-[0.2em] text-zinc-300">
                ICT MUMBAI’S FLAGSHIP ANNUAL CULTURAL FEST
              </span>
            </div>
          </motion.div>

          {/* Main Branding - Authentic Official MANZAR 21.0 Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[280px] xs:max-w-[320px] sm:max-w-[460px] md:max-w-[540px] relative select-none"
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
              className="relative inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-4.5 rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] active:bg-white/[0.20] text-white text-xs sm:text-sm font-extrabold uppercase tracking-widest transition-all duration-300 backdrop-blur-xl border border-white/20 hover:border-white/40 shadow-[0_8px_32px_0_rgba(0,0,0,0.5),inset_0_1px_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_12px_40px_0_rgba(255,255,255,0.12),inset_0_1px_2px_0_rgba(255,255,255,0.35)] hover:scale-[1.02] active:scale-[0.98] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-black overflow-hidden"
            >
              {/* Subtle glass reflection highlight sweep */}
              <div 
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" 
              />
              <span className="relative z-10">EXPLORE EVENTS</span>
              <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;
