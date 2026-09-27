'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { MagneticWrapper } from '@/components/animations/MagneticWrapper';
import { MaskedTextReveal } from '@/components/animations/MaskedTextReveal';
import { WireframeGuitar } from '@/components/animations/WireframeGuitar';
import { WireframePerformer } from '@/components/animations/WireframePerformer';
import { WireframeDrums } from '@/components/animations/WireframeDrums';
import { WireframeSaxophone } from '@/components/animations/WireframeSaxophone';
import dynamic from 'next/dynamic';

const DynamicHeroScene = dynamic(() => import('@/components/three/HeroScene'), { ssr: false });
const View = dynamic(() => import('@react-three/drei').then((mod) => mod.View), { ssr: false });

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 25 });

  const rectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);

  const updateRect = () => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      rectRef.current = {
        left: rect.left + window.scrollX,
        top: rect.top + window.scrollY,
        width: rect.width,
        height: rect.height,
      };
    }
  };

  function handleMouseEnter() {
    updateRect();
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!rectRef.current) updateRect();
    const rect = rectRef.current;
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = (e.pageX - rect.left) / rect.width - 0.5;
    const y = (e.pageY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 60);
    mouseY.set(y * 60);
  }

  return (
    <section 
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-black text-white px-4 pt-24 sm:pt-28 pb-16"
    >
      {/* 3D View Portal Layer */}
      <div 
        ref={viewRef} 
        className="absolute inset-0 pointer-events-none z-0 opacity-80"
        aria-hidden="true"
      >
        <View track={viewRef as any}>
          <DynamicHeroScene intensity={1} />
        </View>
      </div>

      {/* Dynamic Background Glow */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-30 blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, var(--manzar-primary, #6366f1) 0%, var(--manzar-secondary, #ec4899) 40%, transparent 70%)',
          x: springX,
          y: springY,
          scale: 1.3,
        }}
      />

      {/* Central Text Contrast Shield */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 55%, transparent 85%)',
        }}
      />

      {/* Upper-Left Perspective Object: Electric Guitar */}
      <div className="absolute left-2 xl:left-8 top-16 xl:top-20 z-10 hidden md:block pointer-events-none opacity-80 hover:opacity-100 transition-opacity">
        <WireframeGuitar springX={springX} springY={springY} />
      </div>

      {/* Lower-Left Perspective Object: 3D Wireframe Drum Kit */}
      <div className="absolute left-2 xl:left-8 bottom-8 xl:bottom-12 z-10 hidden md:block pointer-events-none opacity-80 hover:opacity-100 transition-opacity">
        <WireframeDrums springX={springX} springY={springY} />
      </div>

      {/* Upper-Right Perspective Object: 3D Wireframe Jazz Saxophone */}
      <div className="absolute right-3 xl:right-8 top-16 xl:top-20 z-10 hidden md:block pointer-events-none opacity-80 hover:opacity-100 transition-opacity">
        <WireframeSaxophone springX={springX} springY={springY} />
      </div>

      {/* Lower-Right Perspective Object: Michael Jackson Performer */}
      <div className="absolute right-2 xl:right-8 bottom-8 xl:bottom-12 z-10 hidden md:block pointer-events-none opacity-80 hover:opacity-100 transition-opacity">
        <WireframePerformer springX={springX} springY={springY} />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto pt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-950/40 text-xs font-semibold uppercase tracking-widest text-indigo-300 mb-8 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          The Annual Cultural Festival
        </motion.div>

        {/* First Design Layout with Official Stencil Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex flex-col items-center justify-center mb-6 select-none"
        >
          <h1 className="font-stencil tracking-wider text-center">
            <span className="block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent drop-shadow-[0_15px_50px_rgba(255,255,255,0.25)]">
              MANZAR
            </span>
            <span className="inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal tracking-widest bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_10px_30px_rgba(99,102,241,0.5)] mt-2">
              21.0
            </span>
          </h1>
        </motion.div>
        
        <div className="text-xl sm:text-2xl md:text-3xl text-slate-200 mb-3 font-light tracking-wide max-w-2xl">
          <MaskedTextReveal text="Where moments become memories." />
        </div>
        
        <p className="text-xs sm:text-sm text-slate-400 uppercase tracking-[0.3em] mb-12 font-medium">
          Institute of Chemical Technology, Mumbai
        </p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <MagneticWrapper>
            <Link 
              href="/events"
              className="w-full sm:w-auto px-9 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full font-bold tracking-wider shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/50 hover:scale-105 transition-all text-sm uppercase inline-block text-center"
              data-cursor="EXPLORE"
            >
              EXPLORE EVENTS
            </Link>
          </MagneticWrapper>
          <MagneticWrapper>
            <Link 
              href="#events-section"
              className="w-full sm:w-auto px-9 py-4 border border-white/20 hover:border-white/50 text-white rounded-full font-bold tracking-wider hover:bg-white/5 transition-all text-sm uppercase inline-block text-center backdrop-blur-sm"
              data-cursor="LINEUP"
            >
              21.0 LINEUP
            </Link>
          </MagneticWrapper>

          {/* Direct Awaaz access on main page for phone */}
          <div className="w-full block md:hidden mt-2">
            <Link 
              href="/awaaz"
              className="w-full px-5 py-3 border border-emerald-500/50 hover:border-emerald-400 bg-emerald-950/60 active:bg-emerald-900/70 text-white rounded-2xl font-bold tracking-wider transition-all text-sm uppercase flex items-center justify-between gap-3 backdrop-blur-md shadow-lg shadow-emerald-950/60 group"
              data-cursor="AWAAZ"
            >
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full overflow-hidden bg-white p-0.5 shrink-0 border border-emerald-400/80 shadow-sm">
                  <Image
                    src="/awaaz-logo.png"
                    alt="Awaaz Logo"
                    width={36}
                    height={36}
                    className="object-contain p-0.5"
                  />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-300 font-extrabold text-xs tracking-wider leading-none">AWAAZ</span>
                    <span className="px-1.5 py-0.5 text-[8px] font-black uppercase rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">CSR</span>
                  </div>
                  <span className="block text-[10px] text-zinc-400 font-mono tracking-tight mt-1">Social Initiative &rarr;</span>
                </div>
              </div>
              <span className="text-emerald-400 font-bold text-base pr-1">&rsaquo;</span>
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 flex flex-col items-center text-slate-400 animate-bounce pointer-events-none">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
