'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { MagneticWrapper } from '@/components/animations/MagneticWrapper';
import { MaskedTextReveal } from '@/components/animations/MaskedTextReveal';

const ShaderDemo_ATC = dynamic(() => import('@/components/ui/atc-shader'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX - innerWidth / 2) * 0.05);
    mouseY.set((clientY - innerHeight / 2) * 0.05);
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-black text-white px-4 pt-24 sm:pt-28 pb-16 selection:bg-amber-400 selection:text-black"
    >
      {/* Real-time WebGL2 ATC Raymarching Animated Shader Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <ShaderDemo_ATC className="w-full h-full" height="100%" />
      </div>

      {/* Interactive Mouse Parallax Ambient Halo (Desktop Only) */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-20 blur-[130px] pointer-events-none hidden md:block"
        style={{
          background: 'radial-gradient(circle at 50% 40%, rgba(99,102,241,0.3) 0%, rgba(245,158,11,0.12) 40%, transparent 70%)',
          x: springX,
          y: springY,
        }}
      />

      {/* Central Soft Contrast Shield: lets vibrant rays shine across perimeter while keeping center text razor sharp */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_75%_65%_at_center,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.15)_55%,transparent_90%)]" />
      
      {/* Seamless bottom transition into EventsPreview */}
      <div className="absolute inset-x-0 bottom-0 h-36 z-0 pointer-events-none bg-gradient-to-t from-black via-black/70 to-transparent" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto pt-16 sm:pt-20">
        {/* Campus & Festival Tag */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-6 rounded-lg border border-amber-400/30 bg-black/60 backdrop-blur-md text-amber-300 text-xs font-mono font-bold tracking-[0.22em] uppercase shadow-[0_0_20px_rgba(245,158,11,0.15)]"
        >
          <span className="w-2 h-2 rounded-sm bg-amber-400 animate-pulse" />
          <span>Institute of Chemical Technology, Mumbai</span>
        </motion.div>

        {/* Official Stencil Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex flex-col items-center justify-center mb-5 select-none"
        >
          <h1 className="font-stencil tracking-wider text-center">
            <span className="block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none bg-gradient-to-b from-white via-zinc-100 to-zinc-300 bg-clip-text text-transparent drop-shadow-[0_15px_40px_rgba(0,0,0,0.9)]">
              MANZAR
            </span>
            <span className="inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal tracking-widest bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] mt-2">
              21.0
            </span>
          </h1>
        </motion.div>
        
        {/* Concrete Hero Headline */}
        <div className="text-xl sm:text-2xl md:text-3xl text-slate-100 mb-3.5 font-semibold tracking-tight max-w-3xl drop-shadow-[0_4px_14px_rgba(0,0,0,0.95)]">
          <MaskedTextReveal text="ICT Mumbai's Flagship Annual Cultural Arena" />
        </div>
        
        {/* Concrete Hero Subtext */}
        <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mb-10 font-normal leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          Three days of headline concerts, high-octane inter-collegiate battles, and electrifying creative spectacles across Matunga campus.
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
              className="w-full sm:w-auto px-9 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white rounded-xl font-bold tracking-wider shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/50 hover:-translate-y-0.5 transition-all text-xs sm:text-sm uppercase inline-flex items-center justify-center border border-indigo-400/40 hover:border-indigo-300"
              data-cursor="EXPLORE"
            >
              EXPLORE EVENTS
            </Link>
          </MagneticWrapper>
          <MagneticWrapper>
            <Link 
              href="#events-section"
              className="w-full sm:w-auto px-9 py-4 border border-white/20 hover:border-amber-400/70 bg-black/60 hover:bg-black/85 text-white rounded-xl font-bold tracking-wider hover:-translate-y-0.5 transition-all text-xs sm:text-sm uppercase inline-flex items-center justify-center backdrop-blur-md shadow-lg shadow-black/50 hover:shadow-[0_0_20px_rgba(251,191,36,0.2)]"
              data-cursor="LINEUP"
            >
              21.0 LINEUP
            </Link>
          </MagneticWrapper>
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
