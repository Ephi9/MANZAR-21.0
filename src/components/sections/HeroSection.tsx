'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { MaskedTextReveal } from '@/components/animations/MaskedTextReveal';

// Dynamic real-time WebGL2 raymarching light beam shader
const ShaderDemo_ATC = dynamic(() => import('@/components/ui/atc-shader'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

// Dynamic interactive Aether Flow constellation particle background
const AetherFlowCanvas = dynamic(
  () => import('@/components/ui/aether-flow-hero').then((mod) => mod.AetherFlowCanvas),
  {
    ssr: false,
    loading: () => null,
  }
);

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
      {/* 1. Dynamic WebGL2 Raymarching Volumetric Light Beam Shader (Refined Ambient Density) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-65">
        <ShaderDemo_ATC className="w-full h-full" height="100%" />
      </div>

      {/* 2. Dynamic Aether Flow Interactive Constellation Particle Overlay (Clean Ethereal Stardust Density) */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-auto mix-blend-screen opacity-40">
        <AetherFlowCanvas transparent={true} densityDivisor={32000} maxParticles={55} />
      </div>

      {/* 3. Interactive Mouse Parallax Ambient Halo (Desktop Only) */}
      <motion.div 
        className="absolute inset-0 z-[2] opacity-30 blur-[130px] pointer-events-none hidden md:block"
        style={{
          background: 'radial-gradient(circle at 50% 40%, rgba(99,102,241,0.35) 0%, rgba(245,158,11,0.18) 40%, transparent 70%)',
          x: springX,
          y: springY,
        }}
      />

      {/* 4. Central Soft Contrast Shield: preserves razor-sharp text readability while letting perimeter beams blaze */}
      <div className="absolute inset-0 z-[3] pointer-events-none bg-[radial-gradient(ellipse_80%_65%_at_center,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.15)_55%,transparent_90%)]" />
      
      {/* 5. Seamless bottom transition into EventsPreview */}
      <div className="absolute inset-x-0 bottom-0 h-36 z-[4] pointer-events-none bg-gradient-to-t from-black via-black/70 to-transparent" />

      {/* 6. Main Hero Stage Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto pt-16 sm:pt-20">
        {/* Official Stencil Typography with Integrated Light Beam Surface Dynamics */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full flex flex-col items-center justify-center mb-5 select-none"
        >
          {/* Volumetric Anamorphic Beam Flare behind MANZAR text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-44 pointer-events-none -z-10 overflow-visible flex items-center justify-center">
            {/* Razor Anamorphic Horizontal Laser Beam Line */}
            <div className="absolute w-[125%] h-[2px] bg-gradient-to-r from-transparent via-amber-300 via-white to-transparent opacity-80 blur-[0.5px] animate-laser-pulse" />
            
            {/* Radiant Volumetric Spotlight Glow */}
            <div className="absolute w-[90%] h-32 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.28)_0%,rgba(168,85,247,0.16)_45%,transparent_75%)] blur-2xl animate-pulse" />
            
            {/* Deep Cosmic Ultraviolet Atmospheric Bloom */}
            <div className="absolute w-[110%] h-40 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.2)_0%,transparent_70%)] blur-3xl" />

            {/* Mouse-reactive specular flare layer */}
            <motion.div
              className="absolute w-72 h-36 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.3)_0%,rgba(245,158,11,0.2)_40%,transparent_70%)] blur-xl"
              style={{
                x: springX,
                y: springY,
              }}
            />
          </div>

          <h1 className="font-stencil tracking-wider text-center relative">
            {/* MANZAR Text with Surface Light Beam Dynamic Sweep */}
            <span className="relative block text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-normal uppercase leading-none drop-shadow-[0_15px_40px_rgba(0,0,0,0.9)]">
              {/* Primary Base Text with Sweeping Chromatic Light Beam */}
              <span
                className="bg-clip-text text-transparent block animate-beam-sweep"
                style={{
                  backgroundImage:
                    'linear-gradient(115deg, #a1a1aa 0%, #f4f4f5 25%, #ffffff 38%, #fef08a 46%, #ffffff 50%, #f59e0b 54%, #c084fc 60%, #f4f4f5 75%, #a1a1aa 100%)',
                  backgroundSize: '250% 100%',
                }}
              >
                MANZAR
              </span>

              {/* Radiant Prismatic Color-Dodge Light Sheen Overlay */}
              <span
                className="absolute inset-0 bg-clip-text text-transparent block pointer-events-none select-none mix-blend-color-dodge animate-beam-sheen"
                style={{
                  backgroundImage:
                    'linear-gradient(115deg, transparent 25%, rgba(254,240,138,0.4) 42%, rgba(255,255,255,0.95) 50%, rgba(245,158,11,0.6) 56%, transparent 72%)',
                  backgroundSize: '250% 100%',
                }}
                aria-hidden="true"
              >
                MANZAR
              </span>
            </span>

            {/* 21.0 Festival Edition Indicator with Harmonic Light Beam Sheen */}
            <span className="relative inline-block text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-normal tracking-widest bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] mt-2">
              21.0
              <span
                className="absolute inset-0 inline-block bg-clip-text text-transparent pointer-events-none select-none mix-blend-color-dodge animate-beam-sheen"
                style={{
                  backgroundImage:
                    'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.9) 50%, transparent 80%)',
                  backgroundSize: '250% 100%',
                  animationDelay: '1.5s',
                }}
                aria-hidden="true"
              >
                21.0
              </span>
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
      </div>

      {/* Subtle Scroll Down Indicator */}
      <div className="absolute bottom-8 flex flex-col items-center text-slate-400 animate-bounce pointer-events-none z-10">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
