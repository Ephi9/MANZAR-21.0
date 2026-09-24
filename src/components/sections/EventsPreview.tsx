import { getPublishedEvents } from '@/features/events/repository';
import { EventPreviewCard } from '@/components/events/EventPreviewCard';
import Link from 'next/link';
import { Calendar, MapPin, HeartHandshake, ArrowRight, Camera } from 'lucide-react';

export async function EventsPreview() {
  const allEvents = await getPublishedEvents();
  const currentTenureEvents = allEvents.filter((e: any) => e.isCurrentTenure);
  const legacyEvents = allEvents.filter((e: any) => !e.isCurrentTenure).slice(0, 3);
  const joyOfGiving = currentTenureEvents.find((e: any) => e.slug === 'joy-of-giving') || currentTenureEvents[0];
  const otherCurrentEvents = currentTenureEvents.filter((e: any) => e.slug !== 'joy-of-giving');

  return (
    <section id="events-section" className="py-24 px-4 md:px-12 bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(245,158,11,0.06),transparent)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-mono text-amber-400 font-bold mb-3 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10">
            Official 21.0 Lineup
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 font-heading">
            EVENT UNIVERSE
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl">
            Explore our official AWAAZ social &amp; environmental drives alongside the cultural extravaganza of MANZAR 21.0.
          </p>
        </div>

        {/* 1. Spotlight: Featured Event (Joy of Giving) */}
        {joyOfGiving && (
          <div className="mb-20">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs uppercase tracking-[0.25em] font-mono font-black text-amber-400">
                Active Campus Drive
              </span>
            </div>

            <div className="relative rounded-3xl overflow-hidden border border-amber-400/30 bg-gradient-to-br from-slate-900/90 via-black to-slate-950 p-6 md:p-10 shadow-[0_0_50px_rgba(245,158,11,0.12)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Poster on Left */}
                <div className="lg:col-span-4 flex justify-center">
                  <div className="relative group max-w-[280px] sm:max-w-[320px] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                    <img
                      src={joyOfGiving.coverImage || '/images/gallery/awaaz/joy-of-giving.jpg'}
                      alt="Joy of Giving Official Flyer"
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
                        ✨ AWAAZ 21.0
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
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 text-sm">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-white">Dates</div>
                        <div className="text-slate-400 text-xs">28 Sep – 1 Oct</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-white">Collection Desk</div>
                        <div className="text-slate-400 text-xs">Godrej Canteen, ICT</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <HeartHandshake className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-white">Impact Partner</div>
                        <div className="text-slate-400 text-xs">RCKCM &amp; Local Shelters</div>
                      </div>
                    </div>
                  </div>

                  {/* Action CTA */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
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

        {/* 2. Official 21.0 Active Events Grid */}
        {otherCurrentEvents.length > 0 && (
          <div className="mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs uppercase tracking-[0.25em] font-mono text-emerald-400 font-bold">
                    Active 21.0 Lineup
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
                  AWAAZ DRIVES &amp; MANZAR FESTIVAL
                </h3>
              </div>
              <p className="text-xs text-slate-400 max-w-md sm:text-right">
                Mangrove &amp; Beach Cleanups, Blood Donation, Orientation, CAMP &amp; Main Event.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherCurrentEvents.map((event: any) => (
                <EventPreviewCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}

        {/* 3. Visual Gallery Invitation Banner */}
        <div className="mb-20 relative rounded-3xl overflow-hidden border border-indigo-500/30 bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-slate-950 p-8 sm:p-12 text-center flex flex-col items-center">
          <div className="p-3 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 mb-4">
            <Camera className="w-6 h-6" />
          </div>
          <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
            EXPLORE 33+ OFFICIAL FESTIVAL PHOTOGRAPHS
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mt-3 font-light">
            Dive into the authentic visual archive of concerts, EHSAAS stage drama, coastal cleanups, and behind-the-scenes camp moments.
          </p>
          <Link
            href="/gallery"
            className="mt-6 inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-indigo-500/25 transition-all hover:scale-105"
          >
            <span>Open Interactive Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4. Previous Years' Legacy Archive */}
        {legacyEvents.length > 0 && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-slate-500" />
                  <span className="text-xs uppercase tracking-[0.25em] font-mono text-slate-400">
                    Past Editions Highlights
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-heading text-slate-200">
                  PREVIOUS YEARS&apos; LEGACY ARCHIVE
                </h3>
              </div>
              <p className="text-xs text-slate-400 max-w-md sm:text-right">
                Explore past iconic spectacles while official 21.0 events unfold.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {legacyEvents.map((event: any) => (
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
