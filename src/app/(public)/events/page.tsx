import { getPublishedEvents } from '@/features/events/repository';
import { EventsPageClient } from '@/features/events/components/EventsPageClient';
import HolographicBeams from '@/components/ui/beams-background';

export const metadata = {
  title: 'Events | MANZAR 21.0',
  description: 'Explore the events at MANZAR 21.0',
};

export default async function EventsPage() {
  const allEvents = await getPublishedEvents();
  const currentEvents = allEvents.filter((e: any) => e.isCurrentTenure);

  return (
    <div className="relative min-h-screen bg-black text-white pt-20 sm:pt-24 pb-20 overflow-hidden">
      {/* Holographic Beams Background */}
      <HolographicBeams
        density={20}
        speed={0.7}
        aberration={2.0}
        opacity={35}
        className="fixed inset-0 pointer-events-none z-0"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <EventsPageClient initialEvents={currentEvents} />
      </div>
    </div>
  );
}
