'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-black text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-red-500/10 blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center text-center px-4 max-w-lg"
      >
        <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mb-6 border border-red-500/30">
          <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
          Something went wrong
        </h1>
        
        <p className="text-gray-400 mb-8">
          We encountered an unexpected error while preparing the stage. Our team has been notified.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => reset()}
            className="inline-flex h-10 items-center justify-center rounded-md bg-[var(--manzar-primary)] px-8 text-sm font-medium text-black shadow transition-colors hover:bg-[var(--manzar-primary)]/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--manzar-primary)]"
          >
            Try Again
          </button>
          
          <button 
            onClick={() => window.location.href = '/'}
            className="inline-flex h-10 items-center justify-center rounded-md bg-transparent px-8 text-sm font-medium text-white shadow-sm transition-colors hover:bg-white/5 border border-white/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
          >
            Return Home
          </button>
        </div>

        <div className="mt-16 opacity-50">
          <span className="text-sm tracking-[0.3em] font-heading">MANZAR 21.0</span>
        </div>
      </motion.div>
    </div>
  );
}
