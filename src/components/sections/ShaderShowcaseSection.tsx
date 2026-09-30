'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Sparkles, ArrowRight, Eye } from 'lucide-react';

const ShaderDemo_ATC = dynamic(() => import('@/components/ui/atc-shader'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[400px] bg-black flex items-center justify-center text-slate-500 font-mono text-sm">
      Initializing Kaleidoscopic Pulse Shader...
    </div>
  ),
});

export function ShaderShowcaseSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden border-t border-b border-indigo-950/40">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Theme Experience
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              KALEIDOSCOPIC <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">PULSE</span>
            </h2>
            <p className="mt-3 text-slate-400 max-w-xl text-base sm:text-lg">
              Live raymarched mathematical shader running in real-time WebGL2. A visual embodiment of the festival&apos;s evolving rhythm.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-all hover:scale-105"
            >
              <Eye className="w-4 h-4" />
              Full Screen View
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Shader Container Card */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-zinc-950/80 shadow-2xl shadow-indigo-950/50 aspect-[16/9] min-h-[380px] max-h-[580px] w-full">
          <ShaderDemo_ATC className="w-full h-full" height="100%" />

          {/* Subtle Vignette Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.85)_100%)]" />

          {/* Badge */}
          <div className="absolute bottom-4 left-4 z-20 pointer-events-none bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-cyan-300/90">
            WebGL2 300 es · Procedural Raymarcher
          </div>
        </div>
      </div>
    </section>
  );
}
