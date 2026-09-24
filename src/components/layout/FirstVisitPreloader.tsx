'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'manzar_intro_v21';

export function FirstVisitPreloader() {
  const [phase, setPhase] = useState<'hidden' | 'active' | 'exiting'>('hidden');
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef(0);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => {
    if (phase === 'exiting' || phase === 'hidden') return;
    setPhase('exiting');
    try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch {}
    exitTimerRef.current = setTimeout(() => {
      setPhase('hidden');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }, 800);
  }, [phase]);

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem(STORAGE_KEY); } catch {}
    if (seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setPhase('active');
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') dismiss();
    };
    window.addEventListener('keydown', onKey);

    const duration = 2400;
    startRef.current = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - startRef.current) / duration, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setTimeout(dismiss, 350);
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <AnimatePresence>
      {phase !== 'hidden' && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          animate={phase === 'exiting' ? {
            opacity: 0,
            scale: 1.06,
            filter: 'blur(16px)',
          } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{
            duration: phase === 'exiting' ? 0.75 : 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          onAnimationComplete={() => {
            if (phase === 'exiting') {
              setPhase('hidden');
              document.body.style.overflow = '';
              document.documentElement.style.overflow = '';
            }
          }}
          className="fixed inset-0 z-[100000] bg-black flex flex-col items-center justify-center select-none overflow-hidden"
          style={{ willChange: 'opacity, transform, filter' }}
          onClick={dismiss}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Loading MANZAR 21.0"
        >
          {/* ── Subtle radial glow behind logo ── */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] rounded-full opacity-40"
              style={{
                background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, rgba(139,92,246,0.15) 40%, transparent 70%)',
              }}
            />
          </div>

          {/* ── Orbital spinning rings ── */}
          <div className="relative flex items-center justify-center mb-10 sm:mb-14">
            {/* Outer ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute w-28 h-28 sm:w-40 sm:h-40 rounded-full border border-indigo-500/30"
              style={{ borderTopColor: 'rgba(99,102,241,0.8)', borderRightColor: 'transparent' }}
            />
            {/* Middle ring (reverse) */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute w-20 h-20 sm:w-28 sm:h-28 rounded-full border border-purple-500/25"
              style={{ borderBottomColor: 'rgba(168,85,247,0.7)', borderLeftColor: 'transparent' }}
            />
            {/* Inner ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
              className="absolute w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-amber-400/30"
              style={{ borderTopColor: 'rgba(251,191,36,0.7)', borderRightColor: 'transparent' }}
            />
            {/* Center dot */}
            <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
          </div>

          {/* ── MANZAR wordmark ── */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative text-center mb-3"
          >
            <h1 className="font-stencil text-5xl sm:text-7xl md:text-8xl tracking-wider uppercase leading-none bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent select-none">
              MANZAR
            </h1>
          </motion.div>

          {/* ── Edition number ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mb-6 sm:mb-8"
          >
            <span className="text-xl sm:text-3xl md:text-4xl font-stencil tracking-[0.35em] bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              21.0
            </span>
          </motion.div>

          {/* ── Tagline ── */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="text-[11px] sm:text-xs text-zinc-500 uppercase tracking-[0.3em] font-mono mb-10 sm:mb-14"
          >
            Where moments become memories
          </motion.p>

          {/* ── Bottom progress section ── */}
          <div className="absolute bottom-8 sm:bottom-12 left-0 right-0 px-8 sm:px-16 md:px-24 max-w-lg mx-auto w-full">
            {/* Progress bar */}
            <div className="w-full h-[2px] bg-zinc-800/80 rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 rounded-full transition-[width] duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-zinc-600">
              <span className="uppercase tracking-widest">
                Institute of Chemical Technology
              </span>
              <span className="text-zinc-400 tabular-nums font-semibold">
                {progress}%
              </span>
            </div>

            {/* Skip hint */}
            <div className="mt-4 text-center">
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
