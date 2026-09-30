import { Suspense } from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { EventsPreview } from '@/components/sections/EventsPreview';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { StatsSection } from '@/components/sections/StatsSection';
import { ShaderShowcaseSection } from '@/components/sections/ShaderShowcaseSection';
import { SponsorsSection } from '@/components/sections/SponsorsSection';
import { CTASection } from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden relative">
      <HeroSection />
      
      <Suspense fallback={<div className="h-96 flex items-center justify-center text-slate-500">Loading Events...</div>}>
        <EventsPreview />
      </Suspense>

      <AboutPreview />
      
      <Suspense fallback={<div className="h-64 flex items-center justify-center text-slate-500">Loading Festival Stats...</div>}>
        <StatsSection />
      </Suspense>

      <ShaderShowcaseSection />

      <SponsorsSection />
      <CTASection />
    </div>
  );
}
