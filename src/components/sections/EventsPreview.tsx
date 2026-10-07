import { getPublishedEvents } from '@/features/events/repository';
import { EventPreviewCard } from '@/components/events/EventPreviewCard';
import Link from 'next/link';

export async function EventsPreview() {
  const allEvents = await getPublishedEvents();

  // Active Lineup cards explicitly ordered: Orientation > Main Event > Camp
  const activeLineupEvents = [
    allEvents.find((e: any) => e.slug === 'orientation-21'),
    allEvents.find((e: any) => e.slug === 'manzar-main-event'),
    allEvents.find((e: any) => e.slug === 'camp-21'),
  ].filter(Boolean);

  // Specific 3 archive events requested: Bollywood Night, Camp, and Belladonna
  const archiveEvents = [
    allEvents.find((e: any) => e.slug === 'asees-kaur-live'),
    allEvents.find((e: any) => e.slug === 'camp-archive') || {
      id: 'evt-camp-archive-card',
      title: 'Camp',
      slug: 'camp-21',
      coverImage: '/images/camp-night.jpg',
      category: { name: 'Workshops & Camp', slug: 'camp', color: '#f59e0b' },
      description: 'An iconic annual tradition of MANZAR featuring creative arts workshops, midnight stage craft, and collaborative retreats under the stars.',
      isCurrentTenure: false,
      edition: 'Archive',
      tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    },
    allEvents.find((e: any) => e.slug === 'belladonna-pageant'),
  ].filter(Boolean);

  return (
    <section id="events-section" className="py-24 px-4 md:px-12 bg-black text-white relative overflow-hidden">
      {/* Removed radial gradient for cleaner background */}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 font-heading">
            EVENTS
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl">
            Explore our official MANZAR 21.0 active initiatives alongside iconic traditions from past editions.
          </p>
        </div>

        {/* 2. Active 21.0 Lineup Grid */}
        {activeLineupEvents.length > 0 && (
          <div className="mb-20 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-amber-400/20 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                  <span className="text-xs uppercase tracking-[0.25em] font-mono text-orange-500 font-bold">
                    Official 21.0 Editions &amp; Highlights
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
                  MANZAR 21.0 ACTIVE LINEUP
                </h3>
              </div>
              <p className="text-xs text-slate-400 max-w-md sm:text-right">
                Inaugural orientation, flagship cultural arena spectacle, and creative Camp retreat.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {activeLineupEvents.map((event: any) => (
                <EventPreviewCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}

        {/* 3. Previous Events Archive Section */}
        {archiveEvents.length > 0 && (
          <div className="mb-20 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-slate-500" />
                  <span className="text-xs uppercase tracking-[0.25em] font-mono text-slate-400 font-bold">
                    Past Editions Highlights
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-heading text-slate-200">
                  PREVIOUS EVENTS ARCHIVE
                </h3>
              </div>
              <p className="text-xs text-slate-400 max-w-md sm:text-right">
                Explore iconic spectacles and landmark traditions of MANZAR.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {archiveEvents.map((event: any) => (
                <EventPreviewCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}



        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link 
            href="/events"
            className="inline-block px-10 py-4 bg-slate-900 border border-zinc-800 hover:border-orange-500 hover:bg-slate-800 text-white rounded-xl transition-all font-bold tracking-widest text-xs uppercase hover:-translate-y-0.5"
          >
            Explore Complete Event Universe
          </Link>
        </div>
      </div>
    </section>
  );
}
