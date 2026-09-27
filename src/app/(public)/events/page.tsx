import { getPublishedEvents } from '@/features/events/repository';
import { EventsPageClient } from '@/features/events/components/EventsPageClient';

export const metadata = {
  title: 'Events | MANZAR 21.0',
  description: 'Explore the events at MANZAR 21.0',
};

export default async function EventsPage() {
  const events = await getPublishedEvents();

  return (
    <div className="min-h-screen bg-black text-white pt-20 sm:pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <EventsPageClient initialEvents={events} />
      </div>
    </div>
  );
}
