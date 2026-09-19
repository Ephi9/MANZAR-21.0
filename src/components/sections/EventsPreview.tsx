import { getPublishedEvents } from '@/features/events/repository';
import { EventPreviewCard } from '@/components/events/EventPreviewCard';
import Link from 'next/link';

export async function EventsPreview() {
  const events = await getPublishedEvents({ limit: 6 });

  return (
    <section id="events-section" className="py-24 px-4 md:px-12 bg-black text-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-mono text-amber-400 font-bold mb-3">
            Official 21.0 Event Universe
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 font-heading">
            FEATURED EVENTS
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-xl">
            From thunderous rock arenas to haute couture runways and social initiatives across Mumbai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.length > 0 ? (
            events.map((event: any) => (
              <EventPreviewCard key={event.id} event={event} />
            ))
          ) : (
            <div className="col-span-full text-center text-slate-500 py-12">
              Loading MANZAR events...
            </div>
          )}
        </div>

        <div className="mt-16 text-center">
          <Link 
            href="/events"
            className="inline-block px-10 py-4 bg-slate-900 border border-amber-400/30 hover:border-amber-400 hover:bg-slate-800 text-white rounded-full transition-all font-bold tracking-widest text-xs uppercase shadow-[0_0_25px_rgba(245,158,11,0.15)]"
          >
            Explore Complete 21.0 Universe &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
