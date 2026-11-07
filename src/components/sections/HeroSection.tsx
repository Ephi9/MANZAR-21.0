'use client';

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HeroMobileMerchPill } from './HeroMerchTeaser';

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
  const sectionRef = useRef<HTMLElement>(null);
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
      if (video) {
        const isDesk = window.matchMedia('(min-width: 768px)').matches;
        video.playbackRate = isDesk ? 1.0 : 0.75;
      }
    };

    video.addEventListener('playing', handlePlaying);

    if (!video.paused && video.currentTime > 0) {
      setIsVideoPlaying(true);
    }

    // Feature-detect reduced motion and saveData preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSaveData = Boolean(
      typeof navigator !== 'undefined' &&
      'connection' in navigator &&
      (navigator as any).connection?.saveData === true
    );
    const shouldAutoPlay = !prefersReducedMotion && !isSaveData;

    // Cinematic slow-motion playback calibration for extra smoothness
    const isInitialDesktop = mediaQuery.matches;
    video.playbackRate = isInitialDesktop ? 1.0 : 0.75;
    if (shouldAutoPlay) {
      video.play().catch(() => {
        // Handled silently if browser power-save mode prevents autoplay; poster remains fully visible
      });
    }

    // Pause video playback when hero section is offscreen to preserve GPU/CPU decode bandwidth
    const section = sectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (section && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !document.hidden && shouldAutoPlay) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(section);
    }

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else {
        const rect = section?.getBoundingClientRect();
        if (rect && rect.bottom > 0 && rect.top < window.innerHeight && shouldAutoPlay) {
          video.play().catch(() => {});
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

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
        video.playbackRate = isDesktop ? 1.0 : 0.75;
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
      document.removeEventListener('visibilitychange', handleVisibility);
      if (observer) {
        observer.disconnect();
      }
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
      ref={sectionRef}
      className="relative w-full min-h-[100svh] h-auto lg:h-[100svh] max-h-[1080px] flex items-center overflow-hidden bg-[#08090C] text-white select-none"
      aria-label="MANZAR 21.0 Hero"
    >
      {/* 1. Cinematic Full-Width Responsive Video Background with Max Scaling & Seamless Loop */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Responsive poster image fallback: Zero layout shift, instant LCP paint */}
        {/* Fades out seamlessly when video begins playback to eliminate static ghosting */}
        <div
          data-testid="hero-poster-fallback"
          className={`absolute inset-0 z-0 overflow-hidden transition-opacity duration-1000 ease-out ${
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
              sizes="(min-width: 768px) 100vw, 1px"
              className="object-cover object-center scale-[1.04] select-none filter brightness-[0.96] contrast-[1.06] saturate-[1.10]"
            />
          </div>
          <div className="block md:hidden w-full h-full relative">
            <Image
              src="/assets/manzar21/hero-poster-mobile.jpg"
              alt="MANZAR 21.0 Live Concert Arena Mobile"
              fill
              priority
              quality={90}
              sizes="(max-width: 767px) 100vw, 1px"
              className="object-cover object-center scale-[1.04] select-none filter brightness-[0.98] contrast-[1.04] saturate-[1.08]"
            />
          </div>
        </div>

        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onLoadedData={() => {
            if (videoRef.current) {
              const isDesk = window.matchMedia('(min-width: 768px)').matches;
              videoRef.current.playbackRate = isDesk ? 1.0 : 0.75;
            }
          }}
          onRateChange={() => {
            if (videoRef.current) {
              const isDesk = window.matchMedia('(min-width: 768px)').matches;
              const targetRate = isDesk ? 1.0 : 0.75;
              if (Math.abs(videoRef.current.playbackRate - targetRate) > 0.02) {
                videoRef.current.playbackRate = targetRate;
              }
            }
          }}
          className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.04] transform-gpu will-change-transform select-none transition-opacity duration-700 md:filter md:brightness-[0.96] md:contrast-[1.06] md:saturate-[1.10] ${
            isVideoPlaying ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Mobile user video (1080x1920 portrait) - listed first for mobile-first preference */}
          <source
            src="/assets/manzar21/hero-video-mobile.mp4"
            type="video/mp4"
            media="(max-width: 767px)"
          />
          {/* Desktop surfing video (1920x1080) */}
          <source
            src="/assets/manzar21/hero-video-desktop.mp4"
            type="video/mp4"
            media="(min-width: 768px)"
          />
          {/* Universal fallback */}
          <source src="/assets/manzar21/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Cinematic atmospheric depth overlay (Desktop only - mobile keeps pure video visibility) */}
        <div className="hidden md:block absolute inset-0 bg-[#08090C]/20 pointer-events-none" />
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
        {/* Volumetric red/crimson spotlight beam wash matching video angle (~130deg) */}
        <div
          className="absolute -top-24 -right-16 w-[130%] h-[125%] pointer-events-none mix-blend-screen opacity-80"
          style={{
            background:
              'radial-gradient(circle at 80% 16%, rgba(244,63,94,0.22) 0%, rgba(225,29,72,0.14) 30%, rgba(245,158,11,0.08) 52%, transparent 75%)',
          }}
        />
        {/* Warm amber stage bounce glow */}
        <div className="absolute top-1/3 left-6 sm:left-12 lg:left-24 w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-amber-500/10 blur-[130px] pointer-events-none" />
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

          {/* Manzar 21.0 - Authentic Saira Stencil Fest Identity (Clean stencil cuts, boldness removed matching reference) */}
          <motion.div variants={itemVariants} className="w-full flex flex-col items-start text-left select-none">
            <h1 className="flex flex-col items-start text-left leading-[0.92] tracking-tight">
              <span className="font-stencil text-[clamp(2.75rem,5.2vw,5.25rem)] font-normal text-white/95 uppercase tracking-wider drop-shadow-[0_10px_35px_rgba(0,0,0,0.95)] drop-shadow-[2px_-2px_14px_rgba(244,63,94,0.24)]">
                MANZAR
              </span>
              <span className="font-stencil text-[clamp(1.75rem,3.2vw,3.25rem)] font-normal tracking-widest text-amber-400 drop-shadow-[0_8px_30px_rgba(245,158,11,0.50)] drop-shadow-[2px_-2px_12px_rgba(251,191,36,0.30)] mt-0.5">
                21.0
              </span>
            </h1>
          </motion.div>

          {/* Three Opening Statements in Anton (Dynamic Fluid Scaling & Light Reflection) */}
          <motion.div variants={itemVariants} className="w-full flex flex-col items-start text-left space-y-0.5 sm:space-y-1 pt-0.5">
            <h2 className="font-anton text-[clamp(1.2rem,2.6vw,2.5rem)] uppercase tracking-tight text-white/95 leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] drop-shadow-[2px_-2px_12px_rgba(244,63,94,0.18)]">
              FEEL THE ADRENALINE.
            </h2>
            <h2 className="font-anton text-[clamp(1.2rem,2.6vw,2.5rem)] uppercase tracking-tight text-white/95 leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] drop-shadow-[2px_-2px_12px_rgba(244,63,94,0.18)]">
              EMBRACE THE CHAOS.
            </h2>
            <h2 className="font-anton text-[clamp(1.2rem,2.6vw,2.5rem)] uppercase tracking-tight text-white/95 leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] drop-shadow-[2px_-2px_12px_rgba(244,63,94,0.18)]">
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

          {/* Live Merch Teaser chip (Shown below Explore Events on both desktop and mobile) */}
          <motion.div variants={itemVariants} className="w-full max-w-xl pt-1">
            <HeroMobileMerchPill />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
