import { getPublishedEvents } from '@/features/events/repository';
import { EventPreviewCard } from '@/components/events/EventPreviewCard';
import HolographicBeams from '@/components/ui/beams-background';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Archive | MANZAR 21.0',
  description: 'Explore previous editions, iconic concerts, and landmark traditions from past MANZAR festivals.',
};

export default async function ArchivePage() {
  const allEvents = await getPublishedEvents();
  const archiveEvents = allEvents.filter((e: any) => !e.isCurrentTenure);

  return (
    <div className="relative min-h-screen bg-black text-[#F3EDE2] pt-24 sm:pt-28 pb-20 overflow-hidden">
      {/* Background Effect */}
      <HolographicBeams
        density={20}
        speed={0.7}
        aberration={2.0}
        opacity={35}
        className="fixed inset-0 pointer-events-none z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 space-y-10">
        {/* Header Strip */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#A06932]/30 pb-6">
          <div className="space-y-2">
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A06932] hover:text-[#F3EDE2] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Current Edition Events</span>
            </Link>
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-[#F3EDE2]">
              Previous Editions Archive
            </h1>
            <p className="text-sm text-[#F3EDE2]/70 max-w-2xl">
              Explore iconic flagship concerts, rock battles, comedy arenas, and cultural showcases from past MANZAR editions.
            </p>
          </div>
        </div>

        {/* Archived Events Grid */}
        {archiveEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {archiveEvents.map((event: any) => (
              <EventPreviewCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-[#F3EDE2]/60 font-mono text-sm border border-zinc-800/80 rounded-2xl bg-zinc-950/60">
            No archived events found.
          </div>
        )}
      </div>
    </div>
  );
}
