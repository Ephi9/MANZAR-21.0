'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import HolographicBeams from '@/components/ui/beams-background';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-black text-white relative overflow-hidden">
      {/* Holographic Beams Background */}
      <HolographicBeams
        density={20}
        speed={1.2}
        aberration={3}
        opacity={70}
        className="fixed inset-0 pointer-events-none z-0"
      />

      {/* Center ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-[var(--manzar-primary,#ea580c)]/10 blur-[120px] rounded-full pointer-events-none z-[1]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center text-center px-4 max-w-xl mx-auto"
      >
        {/* Maintenance Status Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-amber-400 mb-6 shadow-lg shadow-amber-500/10">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          Maintenance Mode Active
        </div>

        {/* Big Stylized Visual Heading */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/30 font-heading uppercase select-none drop-shadow-[0_0_40px_rgba(255,255,255,0.2)]">
          Stay Tuned
        </h1>
        
        {/* Direct statement */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mt-5 mb-3 text-white font-heading">
          Website Is In Maintenance Mode
        </h2>
        
        {/* Explanatory description */}
        <p className="text-zinc-400 mb-8 max-w-md text-xs sm:text-sm md:text-base leading-relaxed">
          We&apos;re currently fine-tuning the platform, tuning up the soundstage, and polishing the festival experience. Stay tuned — MANZAR 21.0 will be back online shortly!
        </p>

        {/* Return Button */}
        <Link 
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black px-8 text-xs uppercase tracking-wider font-mono font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          Return to Homepage
        </Link>

        {/* Brand Stamp */}
        <div className="mt-14 opacity-50">
          <span className="text-xs tracking-[0.3em] font-mono text-zinc-400">MANZAR 21.0</span>
        </div>
      </motion.div>
    </div>
  );
}
