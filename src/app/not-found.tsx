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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-[var(--manzar-primary)]/10 blur-[120px] rounded-full pointer-events-none z-[1]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center text-center px-4"
      >
        <h1 className="text-[8rem] md:text-[12rem] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 font-heading select-none drop-shadow-[0_0_40px_rgba(255,255,255,0.2)]">
          404
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-semibold mt-4 mb-2 text-white font-heading">
          Page not found
        </h2>
        
        <p className="text-zinc-400 mb-8 max-w-md text-sm sm:text-base leading-relaxed">
          The scene you&apos;re looking for doesn&apos;t exist, has been moved, or is currently offstage.
        </p>

        <Link 
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black px-8 text-xs uppercase tracking-wider font-mono font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          Return to Homepage
        </Link>

        <div className="mt-14 opacity-50">
          <span className="text-xs tracking-[0.3em] font-mono text-zinc-400">MANZAR 21.0</span>
        </div>
      </motion.div>
    </div>
  );
}
