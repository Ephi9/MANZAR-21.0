import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HeroSection } from '@/components/sections/HeroSection';
import { EventsPreview } from '@/components/sections/EventsPreview';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { AwaazPreview } from '@/components/sections/AwaazPreview';
import { StatsSection } from '@/components/sections/StatsSection';
import { SponsorsSection } from '@/components/sections/SponsorsSection';
import { CTASection } from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden relative">
      <HeroSection />
      
      <Suspense fallback={<div className="h-96 flex items-center justify-center text-slate-500">Loading Event Universe...</div>}>
        <EventsPreview />
      </Suspense>

      <AboutPreview />

      {/* Direct AWAAZ Feature Showcase with interactive Logo Gateway */}
      <AwaazPreview />
      
      <Suspense fallback={<div className="h-64 flex items-center justify-center text-slate-500">Loading Festival Stats...</div>}>
        <StatsSection />
      </Suspense>

      <SponsorsSection />
      <CTASection />

      {/* Floating Direct AWAAZ Page Access Button via Logo */}
      <Link
        href="/awaaz"
        aria-label="Direct Access to AWAAZ CSR Page"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-zinc-950/95 hover:bg-black border border-emerald-500/50 hover:border-emerald-400 text-white backdrop-blur-xl shadow-2xl shadow-emerald-500/25 hover:scale-105 transition-all group"
      >
        <div className="relative w-8 h-8 rounded-full overflow-hidden bg-white p-0.5 shrink-0 border border-emerald-400/80 shadow-md group-hover:scale-110 transition-transform">
          <Image
            src="/awaaz-logo.png"
            alt="Awaaz Logo"
            fill
            className="object-contain p-0.5"
          />
        </div>
        <div className="text-left hidden sm:block pr-1">
          <span className="block text-[11px] font-black uppercase tracking-wider text-emerald-400 leading-none">AWAAZ CSR</span>
          <span className="block text-[9px] text-zinc-400 font-mono mt-0.5 leading-none">Together we are heard</span>
        </div>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
      </Link>
    </div>
  );
}
