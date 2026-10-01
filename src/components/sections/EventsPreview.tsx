import { getPublishedEvents } from '@/features/events/repository';
import { EventPreviewCard } from '@/components/events/EventPreviewCard';
import Link from 'next/link';
import { Calendar, HeartHandshake, ArrowRight } from 'lucide-react';

export async function EventsPreview() {
  const allEvents = await getPublishedEvents();
  const currentTenureEvents = allEvents.filter((e: any) => e.isCurrentTenure);
  const joyOfGiving = allEvents.find((e: any) => e.slug === 'joy-of-giving');

  // Active lineup events in exact order: Orientation > Main Event > Camp > Beach cleanup
  const activeLineupEvents = [
    allEvents.find((e: any) => e.slug === 'orientation-21'),
    allEvents.find((e: any) => e.slug === 'manzar-main-event'),
    allEvents.find((e: any) => e.slug === 'camp-21'),
    allEvents.find((e: any) => e.slug === 'beach-cleanup-21'),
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
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(245,158,11,0.06),transparent)]" />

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

        {/* 1. Spotlight: Featured Event (Joy of Giving) */}
        {joyOfGiving && (
          <div className="mb-20">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs uppercase tracking-[0.25em] font-mono font-black text-amber-400">
                Upcoming Initiative
              </span>
            </div>

            <div className="relative rounded-3xl overflow-hidden border border-amber-400/30 bg-gradient-to-br from-slate-900/90 via-black to-slate-950 p-6 md:p-10 shadow-[0_0_50px_rgba(245,158,11,0.12)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Poster on Left */}
                <div className="lg:col-span-4 flex justify-center">
                  <div className="relative group max-w-[280px] sm:max-w-[320px] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                    <img
                      src={joyOfGiving.coverImage || '/images/joy-of-giving.jpg'}
                      alt="Joy of Giving Official Flyer"
                      loading="eager"
                      decoding="async"
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>

                {/* Details on Right */}
                <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap mb-3">
                      <span className="px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-widest bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-lg">
                        ✨ MANZAR 21.0
                      </span>
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Social Initiative
                      </span>
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20">
                        FREE / OPEN DONATION
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight text-white mt-2">
                      {joyOfGiving.title}
                    </h3>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-4 line-clamp-3">
                      The Joy of Giving drive is here! Let’s come together and spread kindness by donating clothes, shoes, blankets, books, and stationery to those in need. Every small act of giving can light up someone’s world!
                    </p>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-sm">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-slate-400 font-mono block">Date &amp; Schedule</span>
                        <span className="font-bold text-white">28 Sept – 2 Oct 2026</span>
                        <span className="text-xs text-slate-400 block">10:30 AM – 5:30 PM • Godrej Canteen</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <HeartHandshake className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-slate-400 font-mono block">You Can Donate</span>
                        <span className="font-bold text-white text-xs">Clothes, Shoes, Blankets, Books, Stationery</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="pt-2">
                    <Link
                      href={`/events/${joyOfGiving.slug}`}
                      className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-black font-extrabold rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] hover:scale-[1.02] transition-all text-xs uppercase tracking-widest"
                    >
                      <span>Join Initiative &amp; View Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. Active 21.0 Lineup Grid */}
        {activeLineupEvents.length > 0 && (
          <div className="mb-20 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-amber-400/20 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  <span className="text-xs uppercase tracking-[0.25em] font-mono text-amber-400 font-bold">
                    Active Edition Highlights
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
                  MANZAR 21.0 ACTIVE LINEUP
                </h3>
              </div>
              <p className="text-xs text-slate-400 max-w-md sm:text-right">
                Orientation ceremony, main stage spectacles, Camp workshops, and beach cleanup.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
            className="inline-block px-10 py-4 bg-slate-900 border border-white/20 hover:border-amber-400 hover:bg-slate-800 text-white rounded-full transition-all font-bold tracking-widest text-xs uppercase shadow-[0_0_25px_rgba(245,158,11,0.1)]"
          >
            Explore Complete Event Universe &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
