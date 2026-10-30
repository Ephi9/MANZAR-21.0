'use client';

import React, { useState, useEffect } from 'react';
import Loader from '@/components/ui/loader-15';

export function InitialPageLoader() {
  const [mounted, setMounted] = useState(false);
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Smooth initial entrance delay before fading out
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 700);

    const removeTimer = setTimeout(() => {
      setRemoved(true);
    }, 1100);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#09090b] transition-opacity duration-500 pointer-events-none ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center justify-center gap-4 scale-75 md:scale-90">
        <Loader />
        <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-zinc-400 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
          <span>MANZAR 21.0</span>
        </div>
      </div>
    </div>
  );
}

export default InitialPageLoader;

