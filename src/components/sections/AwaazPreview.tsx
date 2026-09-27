'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, HeartHandshake, Trees, Droplet, Sparkles, CheckCircle2 } from 'lucide-react';

export function AwaazPreview() {
  return (
    <section className="relative py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden border-t border-b border-emerald-500/20">
      {/* Ambient Emerald Green Aurora */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[400px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none -z-0" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="rounded-3xl p-8 sm:p-12 md:p-14 bg-gradient-to-r from-emerald-950/40 via-zinc-950/80 to-zinc-950 border border-emerald-500/30 backdrop-blur-xl shadow-2xl shadow-emerald-950/40 flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          
          {/* Left: Interactive Awaaz Logo Gateway Button */}
          <div className="flex flex-col items-center text-center shrink-0">
            <Link
              href="/awaaz"
              aria-label="Direct Access to AWAAZ Official Page"
              className="group relative flex flex-col items-center justify-center p-6 sm:p-8 rounded-3xl bg-white border-4 border-emerald-400 shadow-[0_0_50px_rgba(16,185,129,0.35)] hover:shadow-[0_0_70px_rgba(16,185,129,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer w-64 sm:w-72"
            >
              {/* Pulsing indicator tag */}
              <div className="absolute -top-3.5 px-3 py-1 rounded-full bg-emerald-500 text-black text-[10px] font-black uppercase tracking-wider shadow-md flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping" />
                <span>Click To Enter AWAAZ</span>
              </div>

              {/* Official Awaaz Logo */}
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 overflow-hidden">
                <Image
                  src="/awaaz-logo.png"
                  alt="Awaaz Logo - Together we are heard...!"
                  fill
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Subtle bottom CTA label */}
              <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-zinc-800 uppercase tracking-wider group-hover:text-emerald-700 transition-colors">
                <span>Open CSR Portal</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <span className="text-[11px] text-zinc-400 font-mono mt-3">
              Official CSR Wing of MANZAR 21.0
            </span>
          </div>

          {/* Right: Narrative, Pillars & Direct Links */}
          <div className="flex-1 space-y-6 text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 mb-3">
                <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                <span>Social Responsibility & Community Action</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
                AWAAZ: Together We Are Heard
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mt-3 font-light">
                AWAAZ is the flagship social impact initiative of MANZAR 21.0 at the Institute of Chemical Technology, Mumbai. We channel collegiate energy into transformative community action across education, healthcare, and environmental conservation.
              </p>
            </div>

            {/* 4 Initiative Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <Link
                href="/awaaz#joy-of-giving"
                className="p-3 rounded-2xl bg-zinc-900/90 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 transition-all text-left group/card"
              >
                <HeartHandshake className="w-5 h-5 text-emerald-400 mb-1.5" />
                <div className="text-xs font-bold text-white group-hover/card:text-emerald-300">Joy of Giving</div>
                <div className="text-[10px] text-zinc-400">Active Collection Drive</div>
              </Link>

              <Link
                href="/awaaz#mangrove-cleanup"
                className="p-3 rounded-2xl bg-zinc-900/90 border border-white/10 hover:border-teal-500/50 hover:bg-teal-950/20 transition-all text-left group/card"
              >
                <Trees className="w-5 h-5 text-teal-400 mb-1.5" />
                <div className="text-xs font-bold text-white group-hover/card:text-teal-300">Mangrove Cleanup</div>
                <div className="text-[10px] text-zinc-400">Wetland Restoration</div>
              </Link>

              <Link
                href="/awaaz#blood-donation-camp"
                className="p-3 rounded-2xl bg-zinc-900/90 border border-white/10 hover:border-rose-500/50 hover:bg-rose-950/20 transition-all text-left group/card"
              >
                <Droplet className="w-5 h-5 text-rose-400 mb-1.5" />
                <div className="text-xs font-bold text-white group-hover/card:text-rose-300">Blood Donation</div>
                <div className="text-[10px] text-zinc-400">Life-Saving Drive</div>
              </Link>

              <Link
                href="/awaaz#beach-cleanup"
                className="p-3 rounded-2xl bg-zinc-900/90 border border-white/10 hover:border-sky-500/50 hover:bg-sky-950/20 transition-all text-left group/card"
              >
                <Sparkles className="w-5 h-5 text-sky-400 mb-1.5" />
                <div className="text-xs font-bold text-white group-hover/card:text-sky-300">Beach Cleanup</div>
                <div className="text-[10px] text-zinc-400">Marine Protection</div>
              </Link>
            </div>

            {/* Direct Access CTA Button */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/awaaz"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider transition-all duration-200 shadow-xl shadow-emerald-500/30 hover:scale-105 cursor-pointer"
              >
                <span>Visit AWAAZ Hub & Initiatives</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/schedule"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider border border-white/15 hover:border-white/30 transition-all cursor-pointer"
              >
                <span>View Full Lineup Schedule &rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
