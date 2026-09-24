'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ManzarLogoSVG } from '@/components/shared/ManzarLogoSVG';
import { Sparkles, Zap, ArrowRight } from 'lucide-react';

const STORAGE_KEY = 'manzar_preloader_seen_v21';

export function FirstVisitPreloader() {
  const [showPreloader, setShowPreloader] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING FESTIVAL MATRIX');
  const [isExiting, setIsExiting] = useState(false);

  const completePreloader = useCallback(() => {
    setIsExiting(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage access errors if in restricted mode
    }
    setTimeout(() => {
      setShowPreloader(false);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }, 600);
  }, []);

  useEffect(() => {
    // Check if user already saw the intro in this browser session
    let alreadySeen = false;
    try {
      alreadySeen = !!sessionStorage.getItem(STORAGE_KEY);
    } catch {
      alreadySeen = false;
    }

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (alreadySeen || prefersReducedMotion) {
      return;
    }

    // First visit in this session: activate preloader and lock scroll
    setShowPreloader(true);
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    // Keyboard listener: Esc or Enter to skip
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        completePreloader();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Progress simulation (~1.8 seconds)
    const startTime = performance.now();
    const duration = 1800; // ms

    let animationFrameId: number;

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(elapsed / duration, 1);
      
      // Smooth cubic bezier easing
      const easedProgress = Math.floor(
        (rawProgress < 0.5 
          ? 4 * rawProgress * rawProgress * rawProgress 
          : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2) * 100
      );

      setProgress(Math.min(easedProgress, 100));

      if (easedProgress < 25) {
        setStatusText('INITIALIZING FESTIVAL MATRIX');
      } else if (easedProgress < 55) {
        setStatusText('SYNCING AWAAZ CSR & CULTURAL STAGES');
      } else if (easedProgress < 85) {
        setStatusText('CALIBRATING ARENA SOUNDSCAPES');
      } else if (easedProgress < 99) {
        setStatusText('IGNITING IMMERSIVE EXPERIENCE');
      } else {
        setStatusText('WELCOME TO MANZAR 21.0');
      }

      if (rawProgress < 1) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        // Hold for 250ms at 100% then exit
        setTimeout(() => {
          completePreloader();
        }, 250);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [completePreloader]);

  if (!showPreloader) return null;

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="first-visit-preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.04, 
            filter: 'blur(12px)',
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
          }}
          className="fixed inset-0 z-[100000] bg-black text-white flex flex-col items-center justify-between p-6 sm:p-12 select-none overflow-hidden"
          style={{ willChange: 'opacity, transform, filter' }}
        >
          {/* ================= BACKGROUND GLOWS & GRID ================= */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Tech grid texture */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#6366f112_1px,transparent_1px),linear-gradient(to_bottom,#6366f112_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_60%,transparent_100%)]" />

            {/* Glowing neon aura nodes */}
            <motion.div 
              animate={{ 
                scale: [1, 1.25, 1],
                opacity: [0.35, 0.6, 0.35]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-indigo-600/30 blur-[140px] rounded-full" 
            />
            <motion.div 
              animate={{ 
                scale: [1.1, 0.9, 1.1],
                opacity: [0.25, 0.45, 0.25]
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-amber-500/20 blur-[130px] rounded-full" 
            />
          </div>

          {/* ================= TOP INSTITUTION BADGE ================= */}
          <div className="relative z-10 w-full max-w-5xl flex items-center justify-between text-xs font-mono tracking-widest text-zinc-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-zinc-300 font-bold uppercase">ICT MUMBAI • ESTD 1933</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[11px] text-zinc-500">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>ANNUAL CULTURAL FESTIVAL</span>
            </div>
          </div>

          {/* ================= CENTER LOGO & TITLE ================= */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-3xl w-full px-4 my-auto space-y-6 sm:space-y-8">
            {/* Centerpiece Vector Logo with Glowing Stencil */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg sm:max-w-2xl px-2"
            >
              <ManzarLogoSVG className="w-full h-auto drop-shadow-[0_0_35px_rgba(99,102,241,0.5)]" />
              
              {/* Shimmer sweep effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none" />
            </motion.div>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-1.5"
            >
              <p className="text-xs sm:text-sm font-mono tracking-[0.3em] uppercase text-indigo-300 font-semibold">
                Where Moments Become Memories
              </p>
              <div className="flex items-center justify-center gap-3 text-[11px] text-zinc-500 font-mono">
                <span>STAGE</span>
                <span>•</span>
                <span>AWAAZ CSR</span>
                <span>•</span>
                <span>CONCERTS</span>
                <span>•</span>
                <span>CAMP</span>
              </div>
            </motion.div>
          </div>

          {/* ================= BOTTOM PROGRESS & TELEMETRY ================= */}
          <div className="relative z-10 w-full max-w-xl mx-auto space-y-4">
            {/* Equalizer frequency bars + percentage */}
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-1.5 text-zinc-400">
                <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span className="text-[11px] tracking-wider uppercase font-bold text-zinc-300">
                  {statusText}
                </span>
              </div>

              {/* Progress percentage digits */}
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-black font-mono text-amber-300 tabular-nums">
                  {String(progress).padStart(2, '0')}%
                </span>
              </div>
            </div>

            {/* Progress Bar Container */}
            <div className="relative w-full h-1.5 sm:h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/80 p-[1px] shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-400 via-indigo-500 to-purple-500 rounded-full relative"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              >
                {/* Glowing light head on the progress bar */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full blur-[2px] shadow-[0_0_12px_#ffffff]" />
              </motion.div>
            </div>

            {/* Micro equalizers & skip prompt */}
            <div className="flex items-center justify-between pt-1 text-[10px] sm:text-[11px] font-mono text-zinc-500">
              <div className="flex items-center gap-1">
                {[40, 75, 55, 90, 60, 85, 45].map((h, i) => (
                  <span
                    key={i}
                    className="w-0.5 bg-indigo-500/70 rounded-full animate-pulse"
                    style={{
                      height: `${(h / 100) * 14}px`,
                      animationDelay: `${i * 0.12}s`,
                      animationDuration: '0.8s',
                    }}
                  />
                ))}
                <span className="ml-1 text-[10px] tracking-widest text-zinc-400">SYSTEM ONLINE</span>
              </div>

              {/* Interactive Skip Button */}
              <button
                type="button"
                onClick={completePreloader}
                className="group flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/60 hover:border-zinc-500 text-zinc-300 hover:text-white transition-all cursor-pointer backdrop-blur-md"
                aria-label="Skip loading animation"
              >
                <span>SKIP INTRO</span>
                <span className="hidden sm:inline text-zinc-500">[ESC]</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
