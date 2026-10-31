'use client';

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Force muted & playsInline for guaranteed mobile & desktop autoplay across WebKit/iOS and Blink
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const mediaQuery = window.matchMedia('(min-width: 768px)');

    // Sync poster and video source based on viewport
    const syncSource = (isDesktop: boolean) => {
      const targetPoster = isDesktop
        ? '/assets/manzar21/hero-poster-desktop.jpg'
        : '/assets/manzar21/hero-poster-mobile.jpg';
      const targetSrc = isDesktop
        ? '/assets/manzar21/hero-video-desktop.mp4'
        : '/assets/manzar21/hero-video-mobile.mp4';

      if (video.poster !== targetPoster) {
        video.poster = targetPoster;
      }

      // If the browser (like WebKit/Safari) ignored <source media="...">, currentSrc will mismatch
      if (video.currentSrc && !video.currentSrc.includes(isDesktop ? 'hero-video-desktop' : 'hero-video-mobile')) {
        video.src = targetSrc;
        video.load();
      }
    };

    // Initial synchronization on mount
    syncSource(mediaQuery.matches);

    // Track playback to crossfade smoothly between poster and video with zero ghosting
    const handlePlaying = () => {
      setIsVideoPlaying(true);
    };

    video.addEventListener('playing', handlePlaying);

    if (!video.paused && video.currentTime > 0) {
      setIsVideoPlaying(true);
    }

    // Gentle cinematic speed calibration for extra smoothness
    video.playbackRate = 0.95;
    video.play().catch(() => {
      // Handled silently if browser power-save mode prevents autoplay; poster remains fully visible
    });

    let lastIsDesktop = mediaQuery.matches;

    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches !== lastIsDesktop) {
        lastIsDesktop = e.matches;
        setIsVideoPlaying(false);
        const isDesktop = e.matches;
        video.poster = isDesktop
          ? '/assets/manzar21/hero-poster-desktop.jpg'
          : '/assets/manzar21/hero-poster-mobile.jpg';
        video.src = isDesktop
          ? '/assets/manzar21/hero-video-desktop.mp4'
          : '/assets/manzar21/hero-video-mobile.mp4';
        video.load();
        video.playbackRate = 0.95;
        video.play().catch(() => {});
      }
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMediaChange);
    } else {
      mediaQuery.addListener(handleMediaChange);
    }

    return () => {
      video.removeEventListener('playing', handlePlaying);
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleMediaChange);
      } else {
        mediaQuery.removeListener(handleMediaChange);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] h-auto lg:h-[100svh] max-h-[1080px] flex items-center overflow-hidden bg-[#08090C] text-white select-none"
      aria-label="MANZAR 21.0 Hero"
    >
      {/* 1. Cinematic Full-Width Responsive Video Background with Max Scaling & Seamless Loop */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Responsive poster image fallback: Zero layout shift, instant LCP paint */}
        {/* Fades out seamlessly when video begins playback to eliminate static ghosting */}
        <div
          data-testid="hero-poster-fallback"
          className={`absolute inset-0 -z-10 overflow-hidden transition-opacity duration-1000 ease-out ${
            isVideoPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="hidden md:block w-full h-full relative">
            <Image
              src="/assets/manzar21/hero-poster-desktop.jpg"
              alt="MANZAR 21.0 Live Concert Arena"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-center scale-[1.04] select-none filter brightness-[0.92] contrast-[1.08] saturate-[1.12]"
            />
          </div>
          <div className="block md:hidden w-full h-full relative">
            <Image
              src="/assets/manzar21/hero-poster-mobile.jpg"
              alt="MANZAR 21.0 Live Concert Arena Mobile"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-center scale-[1.04] select-none filter brightness-[0.92] contrast-[1.08] saturate-[1.12]"
            />
          </div>
        </div>

        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/assets/manzar21/hero-poster-desktop.jpg"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.04] transform-gpu will-change-transform select-none opacity-85 transition-opacity duration-1000 filter brightness-[0.92] contrast-[1.08] saturate-[1.12]"
        >
          {/* Desktop surfing video (1920x1080) */}
          <source
            src="/assets/manzar21/hero-video-desktop.mp4"
            type="video/mp4"
            media="(min-width: 768px)"
          />
          {/* Mobile user video (1080x1920 portrait) */}
          <source
            src="/assets/manzar21/hero-video-mobile.mp4"
            type="video/mp4"
            media="(max-width: 767px)"
          />
          {/* Universal fallback */}
          <source src="/assets/manzar21/hero-video.mp4" type="video/mp4" />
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
      <div className="absolute inset-x-0 top-0 h-28 sm:h-32 z-[2] pointer-events-none bg-gradient-to-b from-black/85 via-black/40 to-transparent" />

      {/* 4. Bottom Vignette (Seamless continuation into subsequent dark sections) */}
      <div className="absolute inset-x-0 bottom-0 h-24 sm:h-32 z-[2] pointer-events-none bg-gradient-to-t from-[#08090C] via-[#08090C]/80 to-transparent" />

      {/* 5. Subtle Warm Amber Ambient Halo Behind Hero Branding */}
      <div
        className="absolute top-1/3 left-6 sm:left-12 lg:left-24 w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-amber-500/12 blur-[130px] pointer-events-none z-[2]"
        aria-hidden="true"
      />

      {/* 6. Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-14 flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-2xl lg:max-w-3xl flex flex-col items-start text-left space-y-4 sm:space-y-4.5 lg:space-y-5"
        >

          {/* Manzar 21.0 - Bold Stencil Fest Identity with Dynamic Fluid Scaling */}
          <motion.div variants={itemVariants} className="w-full flex flex-col items-start text-left select-none">
            <h1 className="flex flex-col items-start text-left leading-[0.92] tracking-tight">
              <span className="font-stencil stencil-bold text-[clamp(2.75rem,5.2vw,5.25rem)] font-normal text-white uppercase tracking-wider drop-shadow-[0_10px_35px_rgba(0,0,0,0.95)]">
                Manzar
              </span>
              <span className="font-stencil stencil-bold text-[clamp(1.75rem,3.2vw,3.25rem)] font-normal tracking-widest text-amber-400 drop-shadow-[0_8px_30px_rgba(245,158,11,0.45)] mt-0.5">
                21.0
              </span>
            </h1>
          </motion.div>

          {/* Three Opening Statements in Anton (Dynamic Fluid Scaling & Commanding Balance) */}
          <motion.div variants={itemVariants} className="w-full flex flex-col items-start text-left space-y-0.5 sm:space-y-1 pt-0.5">
            <h2 className="font-anton text-[clamp(1.2rem,2.6vw,2.5rem)] uppercase tracking-tight text-white leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
              FEEL THE ADRENALINE.
            </h2>
            <h2 className="font-anton text-[clamp(1.2rem,2.6vw,2.5rem)] uppercase tracking-tight text-white leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
              EMBRACE THE CHAOS.
            </h2>
            <h2 className="font-anton text-[clamp(1.2rem,2.6vw,2.5rem)] uppercase tracking-tight text-white leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
              IGNITE THE SPIRIT.
            </h2>
          </motion.div>

          {/* Supporting Descriptive Paragraph in Space Grotesk Medium with Syne ExtraBold Focal Point */}
          <motion.div variants={itemVariants} className="w-full text-left">
            <p className="text-[clamp(0.8125rem,1.1vw,1rem)] text-zinc-300 font-heading font-medium leading-relaxed max-w-xl text-left drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              A collision of art, music, talent and limitless imagination awaits. This is where ordinary ends and{' '}
              <span className="font-syne font-extrabold uppercase tracking-wide bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent px-0.5 drop-shadow-[0_0_15px_rgba(245,158,11,0.45)]">
                EXTRAORDINARY
              </span>{' '}
              begins.
            </p>
          </motion.div>

          {/* Primary CTA - Glassmorphism Explore Events Button (Comfortably Visible Above Fold) */}
          <motion.div variants={itemVariants} className="pt-1.5 sm:pt-2 w-full sm:w-auto text-left">
            <Link
              href="/events"
              className="relative inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 sm:px-9 py-3 sm:py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] active:bg-white/[0.20] text-white text-xs font-extrabold uppercase tracking-widest transition-all duration-300 backdrop-blur-xl border border-white/20 hover:border-white/40 shadow-[0_8px_32px_0_rgba(0,0,0,0.5),inset_0_1px_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_12px_40px_0_rgba(255,255,255,0.12),inset_0_1px_2px_0_rgba(255,255,255,0.35)] hover:scale-[1.02] active:scale-[0.98] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-black overflow-hidden"
            >
              {/* Subtle glass reflection highlight sweep */}
              <div
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
              />
              <span className="relative z-10">EXPLORE EVENTS</span>
              <ArrowRight className="w-3.5 h-3.5 relative z-10 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
