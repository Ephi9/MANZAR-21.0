import React from 'react';
import Loader from '@/components/ui/loader-15';

/**
 * Route-level loading indicator across the entire website.
 *
 * Shows the animated SVG Snurra loader in the viewport center along with a
 * non-blocking top progress bar during route transitions and streaming loads.
 */
export default function Loading() {
  return (
    <>
      {/* Top progress bar — always visible, non-blocking */}
      <div
        className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none"
        aria-hidden="true"
      >
        <div className="h-[2px] w-full overflow-hidden bg-zinc-900/50">
          <div
            className="h-full w-1/3 bg-gradient-to-r from-pink-500 via-orange-500 to-amber-400 rounded-full"
            style={{
              animation: 'loadSlide 1.2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      {/* Centered Snurra loader — elegant translucent backdrop */}
      <div className="fixed inset-0 z-[9998] flex flex-col items-center justify-center pointer-events-none bg-black/40 backdrop-blur-[2px] transition-opacity duration-300">
        <div className="flex flex-col items-center justify-center gap-3 scale-75 md:scale-90 select-none">
          <Loader />
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-zinc-400 uppercase mt-[-10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            <span>Loading MANZAR 21.0...</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes loadSlide {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </>
  );
}
