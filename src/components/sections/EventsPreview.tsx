import { getPublishedEvents } from '@/features/events/repository';
import { EventsDeckShowcase, type DeckEventItem } from './EventsDeckShowcase';

const COMPETITION_SLUGS = [
  'bandwars',
  'open-mic',
  'fashion-show',
  'street-dance-battle',
  'belladonna-pageant',
  'dance-competition',
  'mingle-matrix',
  'instrumentals',
  'cine-maa',
  'e-clash',
];

const EVENT_COVER_FALLBACKS: Record<string, string> = {
  'bandwars': 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80',
  'open-mic': 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80',
  'fashion-show': 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
  'street-dance-battle': 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80',
  'belladonna-pageant': 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1200&q=80',
  'dance-competition': 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80',
  'mingle-matrix': 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
  'instrumentals': 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200&q=80',
  'cine-maa': 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
  'e-clash': 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
};

export async function EventsPreview() {
  const allEvents = await getPublishedEvents();

  // All 10 official MANZAR 21.0 competitions from rulebook
  const competitionEvents: DeckEventItem[] = COMPETITION_SLUGS.map((slug) =>
    allEvents.find((e: any) => e.slug === slug)
  )
    .filter(Boolean)
    .map((event: any) => ({
      id: String(event.id),
      slug: String(event.slug),
      title: String(event.title),
      categoryName: event.category?.name ? String(event.category.name) : undefined,
      bgImage:
        event.coverImage ||
        EVENT_COVER_FALLBACKS[event.slug] ||
        '/images/gallery/events/live-performer-energy.jpg',
    }));

  return (
    <section id="events-section" className="py-24 px-4 md:px-12 bg-[#09090b] text-white relative overflow-hidden">
      {/* Ambient background light orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-[#A06932]/10 blur-[130px] pointer-events-none animate-float-slow" />
      <div className="absolute bottom-1/3 -right-32 w-96 h-96 rounded-full bg-[#A06932]/10 blur-[140px] pointer-events-none animate-float-reverse" />

      <EventsDeckShowcase events={competitionEvents} />
    </section>
  );
}
