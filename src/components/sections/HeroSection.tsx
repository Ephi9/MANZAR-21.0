'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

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
      className="relative w-full min-h-[100svh] h-auto lg:h-[100svh] lg:min-h-[860px] xl:min-h-[920px] max-h-[1200px] flex items-center overflow-hidden bg-[#08090C] text-white select-none"
      aria-label="MANZAR 21.0 Hero"
    >
      {/* 1. Cinematic Full-Width Video Background with Max Scaling & Seamless Loop */}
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
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-t from-[#08090C] via-[#08090C]/90 via-55% to-[#08090C]/40 lg:bg-gradient-to-r lg:from-[#08090C] lg:via-[#08090C]/90 lg:via-50% lg:to-transparent lg:to-80%"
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
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-3xl lg:max-w-4xl flex flex-col items-start text-left space-y-5 sm:space-y-6 md:space-y-7"
        >

          {/* Manzar 21.0 - Stencil Fest Identity (Left-Aligned, Two Lines, Oversized) */}
          <motion.div variants={itemVariants} className="w-full flex flex-col items-start text-left select-none">
            <h1 className="flex flex-col items-start text-left leading-none tracking-tight">
              <span className="font-stencil text-6xl xs:text-7xl sm:text-8xl md:text-9xl lg:text-[7.75rem] xl:text-[9rem] font-normal text-white uppercase drop-shadow-[0_12px_40px_rgba(0,0,0,0.95)]">
                Manzar
              </span>
              <span className="font-stencil text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7rem] font-normal tracking-wider sm:tracking-widest text-amber-400 drop-shadow-[0_8px_30px_rgba(245,158,11,0.4)] mt-0.5 sm:mt-1">
                21.0
              </span>
            </h1>
          </motion.div>

          {/* Three Opening Statements in Anton (Uppercase, Oversized, Commanding Dominance) */}
          <motion.div variants={itemVariants} className="w-full flex flex-col items-start text-left space-y-1 sm:space-y-1.5 pt-1 sm:pt-2">
            <h2 className="font-anton text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.25rem] uppercase tracking-tight text-white leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
              FEEL THE ADRENALINE.
            </h2>
            <h2 className="font-anton text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.25rem] uppercase tracking-tight text-white leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
              EMBRACE THE CHAOS.
            </h2>
            <h2 className="font-anton text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.25rem] uppercase tracking-tight text-white leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
              IGNITE THE SPIRIT.
            </h2>
          </motion.div>

          {/* Supporting Descriptive Paragraph in Space Grotesk Medium with Syne ExtraBold Focal Point */}
          <motion.div variants={itemVariants} className="w-full text-left pt-1">
            <p className="text-sm xs:text-base sm:text-lg md:text-xl text-zinc-300 font-heading font-medium leading-relaxed sm:leading-relaxed max-w-2xl text-left drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              A collision of art, music, talent and limitless imagination awaits. This is where ordinary ends and{' '}
              <span className="font-syne font-extrabold uppercase tracking-wide bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent px-0.5 drop-shadow-[0_0_15px_rgba(245,158,11,0.45)]">
                EXTRAORDINARY
              </span>{' '}
              begins.
            </p>
          </motion.div>

          {/* Primary CTA - Glassmorphism Explore Events Button */}
          <motion.div variants={itemVariants} className="pt-2 sm:pt-4 w-full sm:w-auto text-left">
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

        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
