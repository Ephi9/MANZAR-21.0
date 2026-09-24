'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'manzar_intro_v21';

export function FirstVisitPreloader() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  const dismissedRef = useRef(false);
  const rafRef = useRef<number>(0);

  // Stable dismiss function that NEVER suffers from stale closures
  const dismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;

    // Immediately restore scrolling so page is never trapped
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Safe fallback for restricted storage / private mode
    }

    setIsExiting(true);

    // Guaranteed unmount timer (double protection alongside onAnimationComplete)
    setTimeout(() => {
      setIsVisible(false);
    }, 600);
  };

  const dismissRef = useRef(dismiss);
  dismissRef.current = dismiss;

  useEffect(() => {
    // 1. Check if user already saw the intro in this browser session
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(STORAGE_KEY);
    } catch {
      seen = false;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (seen || prefersReducedMotion) {
      return;
    }

    // 2. Activate preloader
    setIsVisible(true);
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    // 3. Keyboard skip listener
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        dismissRef.current();
      }
    };
    window.addEventListener('keydown', onKey);

    // 4. Hard safety fallback timer: ALWAYS dismiss after 3.2s maximum
    const safetyTimer = setTimeout(() => {
      dismissRef.current();
    }, 3200);

    // 5. Smooth progress animation (~1.8 seconds)
    const startTime = performance.now();
    const duration = 1800;

    const tick = (now: number) => {
      if (dismissedRef.current) return;

      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic curve
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        // Brief 180ms pause at 100% then smooth exit
        setTimeout(() => {
          dismissRef.current();
        }, 180);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(safetyTimer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="first-visit-preloader"
          initial={{ opacity: 1 }}
          animate={
            isExiting
              ? {
                  opacity: 0,
                  scale: 1.05,
                  filter: 'blur(12px)',
                }
              : { opacity: 1, scale: 1, filter: 'blur(0px)' }
          }
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          onAnimationComplete={() => {
            if (isExiting) {
              setIsVisible(false);
              document.body.style.overflow = '';
              document.documentElement.style.overflow = '';
            }
          }}
          onClick={() => dismissRef.current()}
          className="fixed inset-0 z-[100000] bg-black flex flex-col items-center justify-center select-none overflow-hidden cursor-pointer"
          style={{ willChange: 'opacity, transform, filter' }}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Loading MANZAR 21.0"
        >
          {/* Subtle radial ambient glow behind central logo */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[650px] sm:h-[650px] rounded-full opacity-40 blur-[100px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(99,102,241,0.35) 0%, rgba(139,92,246,0.15) 45%, transparent 70%)',
              }}
            />
          </div>

          {/* Orbital Concentric Spinning Rings */}
          <div className="relative flex items-center justify-center mb-8 sm:mb-12 pointer-events-none">
            {/* Outer ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute w-24 h-24 sm:w-36 sm:h-36 rounded-full border border-indigo-500/30"
              style={{
                borderTopColor: 'rgba(99,102,241,0.85)',
                borderRightColor: 'transparent',
              }}
            />
            {/* Middle ring (reverse spin) */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute w-16 h-16 sm:w-24 sm:h-24 rounded-full border border-purple-500/25"
              style={{
                borderBottomColor: 'rgba(168,85,247,0.75)',
                borderLeftColor: 'transparent',
              }}
            />
            {/* Inner ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="absolute w-10 h-10 sm:w-14 sm:h-14 rounded-full border border-amber-400/30"
              style={{
                borderTopColor: 'rgba(251,191,36,0.75)',
                borderRightColor: 'transparent',
              }}
            />
            {/* Center core pulse */}
            <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
          </div>

          {/* MANZAR Stencil Typography */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative text-center mb-2 pointer-events-none px-4"
          >
            <h1 className="font-stencil text-5xl sm:text-7xl md:text-8xl tracking-wider uppercase leading-none bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent drop-shadow-[0_10px_35px_rgba(255,255,255,0.15)]">
              MANZAR
            </h1>
          </motion.div>

          {/* Edition 21.0 Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mb-4 sm:mb-6 pointer-events-none"
          >
            <span className="text-xl sm:text-3xl md:text-4xl font-stencil tracking-[0.3em] bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              21.0
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[11px] sm:text-xs text-zinc-500 uppercase tracking-[0.3em] font-mono mb-10 sm:mb-14 pointer-events-none px-4 text-center"
          >
            Where moments become memories
          </motion.p>

          {/* Progress Bar & Status (Bottom) */}
          <div className="absolute bottom-8 sm:bottom-12 left-0 right-0 px-6 sm:px-12 md:px-20 max-w-lg mx-auto w-full pointer-events-none">
            {/* Progress Bar Track */}
            <div className="w-full h-[2.5px] bg-zinc-800/80 rounded-full overflow-hidden mb-2.5">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 rounded-full transition-[width] duration-75 ease-linear shadow-[0_0_8px_rgba(99,102,241,0.6)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-zinc-500">
              <span className="uppercase tracking-widest truncate max-w-[200px] sm:max-w-none">
                ICT MUMBAI • ESTD 1933
              </span>
              <span className="text-zinc-300 tabular-nums font-semibold shrink-0">
                {progress}%
              </span>
            </div>

            {/* Tap / Click Skip Hint */}
            <div className="mt-3.5 text-center">
              <span className="text-[10px] text-zinc-600 font-mono tracking-wider">
                TAP ANYWHERE OR PRESS ESC TO SKIP
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
