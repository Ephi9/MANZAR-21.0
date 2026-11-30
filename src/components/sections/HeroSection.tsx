'use client';

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HeroMobileMerchPill } from './HeroMerchTeaser';
import {
  CinematicLetterDrop,
  TacticalSliceText,
} from '@/components/animations/AaaMotionPrimitives';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    // On desktop, static online hero image is used; video is reserved for mobile
    if (mediaQuery.matches || prefersReducedMotion) {
      return;
    }

    // Respect Save-Data and constrained cellular links so mobile LCP stays instant
    const navConn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (
      navConn?.saveData ||
      (navConn?.effectiveType && ['slow-2g', '2g', '3g'].includes(navConn.effectiveType))
    ) {
      return;
    }

    const startVideoLoad = () => setShouldLoadVideo(true);
    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(startVideoLoad, { timeout: 1200 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = globalThis.setTimeout(startVideoLoad, 650);
    return () => globalThis.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!shouldLoadVideo) return;
    const video = videoRef.current;
    if (!video) return;

    // Force muted & playsInline for guaranteed mobile autoplay
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const handlePlaying = () => {
      setIsVideoPlaying(true);
    };

    video.addEventListener('playing', handlePlaying);
    video.load();
    video.play().catch(() => {});

    return () => {
      video.removeEventListener('playing', handlePlaying);
    };
  }, [shouldLoadVideo]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full min-h-[100svh] h-auto lg:h-[100svh] max-h-[1080px] flex items-center overflow-hidden bg-[#08090C] text-white select-none"
      aria-label="MANZAR 21.0 Hero"
    >
      {/* 1. Cinematic Full-Width Responsive Hero Background with AAA Camera Push-In */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.09, opacity: 0.45 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none will-change-transform"
      >
        {/* Desktop Static Image: Atmospheric online concert arena matching Ivory, Camel, and Black palette */}
        <div className="hidden md:block absolute inset-0 w-full h-full">
          <Image
            src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2560&q=85"
            alt="MANZAR 21.0 Cultural Arena Concert"
            fill
            priority
            loading="eager"
            fetchPriority="high"
            quality={90}
            sizes="(min-width: 768px) 100vw, 1px"
            className="object-cover object-center scale-[1.02] filter brightness-[0.76] contrast-[1.12] saturate-[1.15]"
          />
          {/* Subtle camel and dark stage gradient overlays for superior typography contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/40 pointer-events-none" />
        </div>

        {/* Mobile: LCP poster first, deferred streaming video */}
        <div className="block md:hidden absolute inset-0 w-full h-full">
          <div
            data-testid="hero-poster-fallback"
            className={`absolute inset-0 z-0 overflow-hidden transition-opacity duration-1000 ease-out ${
              isVideoPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <Image
              src="/assets/manzar21/hero-poster-mobile.jpg"
              alt="MANZAR 21.0 Live Concert Arena Mobile"
              fill
              priority
              loading="eager"
              fetchPriority="high"
              quality={90}
              sizes="(max-width: 767px) 100vw, 1px"
              className="object-cover object-center scale-[1.04] select-none filter brightness-[0.98] contrast-[1.04] saturate-[1.08]"
            />
          </div>

          {shouldLoadVideo && (
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              poster="/assets/manzar21/hero-poster-mobile.jpg"
              className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.04] transform-gpu will-change-transform select-none transition-opacity duration-700 ${
                isVideoPlaying ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <source
                src="/assets/manzar21/hero-video-mobile.mp4"
                type="video/mp4"
              />
              <source src="/assets/manzar21/hero-video.mp4" type="video/mp4" />
            </video>
          )}
        </div>
      </motion.div>

      {/* Minimal Warm-White Corner Framing (Non-blocking) */}
      <div
        className="hidden md:block absolute inset-4 lg:inset-7 z-[3] pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-full"
        >
          <span className="absolute top-16 left-0 w-5 h-5 border-t border-l border-[#F5EDE0]/25" />
          <span className="absolute top-16 right-0 w-5 h-5 border-t border-r border-[#F5EDE0]/25" />
          <span className="absolute bottom-2 left-0 w-5 h-5 border-b border-l border-[#F5EDE0]/25" />
          <span className="absolute bottom-2 right-0 w-5 h-5 border-b border-r border-[#F5EDE0]/25" />
        </motion.div>
      </div>

      {/* 2. Left-Side Readability & Video Blend Shield with Slight Gaussian Blur (Desktop only; on mobile text is directly inside the video) */}
      {/* Black moderate opacity gradation with gaussian blur behind text on left, fading to transparent until midway (50%) for pristine aesthetic */}
      <div
        className="hidden md:block absolute inset-0 z-[1] pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Soft Gaussian blur layer gently masked from left (blur active) to midway (transparent / crisp video) */}
        <div
          className="absolute inset-0 backdrop-blur-[6px] pointer-events-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 18%, rgba(0,0,0,0.40) 34%, rgba(0,0,0,0) 50%)',
            maskImage:
              'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 18%, rgba(0,0,0,0.40) 34%, rgba(0,0,0,0) 50%)',
          }}
        />
        {/* Black moderate opacity gradation from dark to transparent from left to right until midway (50%) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, rgba(8,9,12,0.76) 0%, rgba(8,9,12,0.58) 18%, rgba(8,9,12,0.30) 32%, rgba(8,9,12,0.08) 42%, transparent 50%)',
          }}
        />
      </div>

      {/* 3. Top Vignette (Soft dark foundation for floating navbar clearance on desktop) */}
      <div className="hidden md:block absolute inset-x-0 top-0 h-28 sm:h-32 z-[2] pointer-events-none bg-gradient-to-b from-black/80 via-black/35 to-transparent" />

      {/* 4. Bottom Vignette (Desktop continuation into subsequent dark sections) */}
      <div className="hidden md:block absolute inset-x-0 bottom-0 h-24 sm:h-32 z-[2] pointer-events-none bg-gradient-to-t from-[#08090C] via-[#08090C]/70 to-transparent" />

      {/* 5. Directional stage lighting background wash matching video light source & physics (Origin: top-right stage lights beaming diagonally down-left across the text) */}
      <div
        className="hidden md:block absolute inset-0 pointer-events-none z-[2] overflow-hidden"
        aria-hidden="true"
      >
        {/* Soft ambient stage light wash (no pulsing/growing glow ring) */}
        <div
          className="absolute -top-24 -right-16 w-[130%] h-[125%] pointer-events-none mix-blend-screen opacity-65"
          style={{
            background:
              'radial-gradient(circle at 80% 16%, rgba(244,63,94,0.18) 0%, rgba(225,29,72,0.10) 30%, rgba(245,158,11,0.06) 52%, transparent 75%)',
          }}
        />
        {/* Warm amber/camel stage bounce glow */}
        <div className="absolute top-1/3 left-6 sm:left-12 lg:left-24 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-amber-500/12 blur-[140px] pointer-events-none animate-float-slow" />
        {/* Secondary floating camel aura */}
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-[#A06932]/12 blur-[120px] pointer-events-none animate-float-reverse" />
      </div>

      {/* 6. Physical Stage Light Reflection OVER Text on Left (Origin: Top-Right Stage Lights beaming at ~130deg across typography) */}
      <div
        className="hidden md:block absolute inset-0 pointer-events-none z-20 overflow-hidden"
        aria-hidden="true"
      >
        {/* Specular light streak casting reflection directly over typography container on the left */}
        <div
          className="absolute top-1/6 left-0 w-full max-w-4xl h-[520px] pointer-events-none mix-blend-screen opacity-65 blur-2xl"
          style={{
            background:
              'linear-gradient(130deg, transparent 10%, rgba(244,63,94,0.18) 36%, rgba(245,158,11,0.09) 55%, transparent 88%)',
          }}
        />
        {/* Specular glint focused across the MANZAR header letters */}
        <div
          className="absolute top-1/4 left-8 sm:left-16 lg:left-24 w-96 h-48 pointer-events-none mix-blend-screen opacity-50 blur-xl"
          style={{
            background:
              'radial-gradient(ellipse at 40% 50%, rgba(255,255,255,0.18) 0%, rgba(244,63,94,0.12) 45%, transparent 75%)',
          }}
        />
      </div>

      {/* 7. Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-14 flex flex-col lg:flex-row items-center lg:items-center justify-between gap-8 lg:gap-10 xl:gap-14">
        {/* Left Column: Hero Brand & Direct Call To Action */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-2xl lg:max-w-xl xl:max-w-2xl flex flex-col items-start text-left space-y-4 sm:space-y-4.5 lg:space-y-5"
        >

          {/* Manzar 21.0 - Silky Cinematic Letter Drop Reveal */}
          <div className="w-full flex flex-col items-start text-left select-none relative">
            <h1 className="flex flex-col items-start text-left leading-[0.92] tracking-tight">
              <span className="font-stencil text-[clamp(2.75rem,5.2vw,5.25rem)] font-normal text-white/95 uppercase tracking-wider drop-shadow-[0_10px_35px_rgba(0,0,0,0.95)] drop-shadow-[2px_-2px_14px_rgba(255,248,236,0.18)]">
                <CinematicLetterDrop
                  text="MANZAR"
                  delayStart={0.08}
                  stagger={0.055}
                  dropHeight={-46}
                />
              </span>
              <span className="relative font-stencil text-[clamp(1.75rem,3.2vw,3.25rem)] font-normal tracking-widest text-amber-400 drop-shadow-[0_8px_30px_rgba(245,158,11,0.45)] mt-0.5">
                <CinematicLetterDrop
                  text="21.0"
                  delayStart={0.38}
                  stagger={0.05}
                  dropHeight={-30}
                />
                {/* Warm-white underline lock sweep */}
                <motion.span
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ delay: 0.65, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-[1.5px] w-full origin-left bg-gradient-to-r from-[#FFFDF8] via-[#F5EDE0]/70 to-transparent mt-1"
                />
              </span>
            </h1>
          </div>

          {/* Three Opening Statements in Anton — Smooth Velocity Slice Reveals */}
          <div className="w-full flex flex-col items-start text-left space-y-0.5 sm:space-y-1 pt-0.5">
            <TacticalSliceText direction="left" delay={0.55}>
              <h2 className="font-anton text-[clamp(1.2rem,2.6vw,2.5rem)] uppercase tracking-tight text-white/95 leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
                FEEL THE ADRENALINE.
              </h2>
            </TacticalSliceText>
            <TacticalSliceText direction="right" delay={0.68}>
              <h2 className="font-anton text-[clamp(1.2rem,2.6vw,2.5rem)] uppercase tracking-tight text-white/95 leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
                EMBRACE THE CHAOS.
              </h2>
            </TacticalSliceText>
            <TacticalSliceText direction="left" delay={0.81}>
              <h2 className="font-anton text-[clamp(1.2rem,2.6vw,2.5rem)] uppercase tracking-tight text-white/95 leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
                IGNITE THE SPIRIT.
              </h2>
            </TacticalSliceText>
          </div>

          {/* Supporting Descriptive Paragraph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="w-full text-left"
          >
            <p className="text-[clamp(0.8125rem,1.1vw,1rem)] text-zinc-300 font-heading font-medium leading-relaxed max-w-xl text-left drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              A collision of art, music, talent and limitless imagination awaits. This is where ordinary ends and{' '}
              <span className="font-syne font-extrabold uppercase tracking-wide bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent px-0.5 drop-shadow-[0_0_15px_rgba(245,158,11,0.45)]">
                EXTRAORDINARY
              </span>{' '}
              begins.
            </p>
          </motion.div>

          {/* Primary CTA - Smooth Explore Events & Register Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="pt-1.5 sm:pt-2 w-full flex flex-wrap items-center gap-3 text-left"
          >
            <Link
              href="/events"
              className="relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] active:bg-white/[0.20] text-white text-xs font-extrabold uppercase tracking-widest transition-all duration-300 backdrop-blur-xl border border-white/20 hover:border-white/40 shadow-[0_8px_32px_0_rgba(0,0,0,0.5),inset_0_1px_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_12px_40px_0_rgba(255,255,255,0.12),inset_0_1px_2px_0_rgba(255,255,255,0.35)] hover:scale-[1.02] active:scale-[0.98] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-black overflow-hidden"
            >
              {/* Subtle glass reflection highlight sweep */}
              <div
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
              />
              <span className="relative z-10">EXPLORE EVENTS</span>
              <ArrowRight className="w-3.5 h-3.5 relative z-10 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
            <Link
              href="/register"
              className="relative inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-[#A06932] hover:bg-[#b57a3d] text-[#F3EDE2] text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_4px_20px_rgba(160,105,50,0.45)] hover:shadow-[0_8px_30px_rgba(160,105,50,0.65)] hover:scale-[1.04] active:scale-[0.97] cursor-pointer overflow-hidden group border border-[#c4894e]/30"
            >
              {/* Dynamic light sheen sweep on hover */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
              <span className="relative z-10">REGISTER</span>
              <ArrowRight className="w-3.5 h-3.5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Live Merch Teaser chip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.28, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl pt-1"
          >
            <HeroMobileMerchPill />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
