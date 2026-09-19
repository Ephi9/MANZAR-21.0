'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-black text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-[var(--manzar-primary)]/10 blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center text-center px-4"
      >
        <h1 className="text-[8rem] md:text-[12rem] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 font-heading">
          404
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-medium mt-4 mb-2">
          Page not found
        </h2>
        
        <p className="text-gray-400 mb-8 max-w-md">
          The scene you&apos;re looking for doesn&apos;t exist, has been moved, or is currently offstage.
        </p>

        <Link 
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-md bg-white/10 px-8 text-sm font-medium text-white shadow transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white border border-white/10 backdrop-blur-sm"
        >
          Return to Homepage
        </Link>

        <div className="mt-16 opacity-50">
          <span className="text-sm tracking-[0.3em] font-heading">MANZAR 21.0</span>
        </div>
      </motion.div>
    </div>
  );
}
