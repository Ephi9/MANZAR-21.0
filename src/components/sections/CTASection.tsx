'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="relative py-28 md:py-36 px-4 sm:px-6 md:px-12 overflow-hidden border-t border-zinc-900 bg-black">
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[250px] bg-indigo-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center space-y-8 z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-mono uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          Limited Early Passes
        </div>

        <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight font-heading leading-[1.08]">
          Ready to be part of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-indigo-300">
            MANZAR 21.0?
          </span>
        </h2>

        <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto font-body leading-relaxed">
          Join thousands of others in the biggest cultural fest. Pre-register with your login credentials to receive priority passes and live festival alerts.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/login"
            className="px-10 py-5 bg-white text-black text-base sm:text-lg font-extrabold rounded-2xl hover:bg-zinc-200 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer inline-flex items-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.25)] group"
          >
            <span>PRE-REGISTER</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
