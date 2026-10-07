import { Suspense } from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { EventsPreview } from '@/components/sections/EventsPreview';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { StatsSection } from '@/components/sections/StatsSection';
import { SponsorsSection } from '@/components/sections/SponsorsSection';
import { CTASection } from '@/components/sections/CTASection';

function EventsSkeleton() {
  return (
    <div className="py-24 px-4 md:px-12 bg-black w-full">
      <div className="max-w-7xl mx-auto">
        <div className="h-16 w-64 bg-zinc-900 rounded mx-auto mb-16 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-[460px] bg-zinc-900 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="py-20 px-4 bg-zinc-950 w-full flex justify-center">
      <div className="flex flex-wrap justify-center gap-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-40 h-32 bg-zinc-900 rounded-xl animate-pulse" />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden relative">
      <HeroSection />
      
      <Suspense fallback={<EventsSkeleton />}>
        <EventsPreview />
      </Suspense>

      <AboutPreview />
      
      <Suspense fallback={<StatsSkeleton />}>
        <StatsSection />
      </Suspense>

      <SponsorsSection />
      <CTASection />
    </div>
  );
}
