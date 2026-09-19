import { getPublishedEvents, getEventCategories } from '@/features/events/repository';
import { EventsPageClient } from '@/features/events/components/EventsPageClient';

export const metadata = {
  title: 'Events | MANZAR 21.0',
  description: 'Explore the events at MANZAR 21.0',
};

export default async function EventsPage() {
  const [events, categories] = await Promise.all([
    getPublishedEvents(),
    getEventCategories()
  ]);

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-12">
          EVENT <span className="text-zinc-500">UNIVERSE</span>
        </h1>
        
        <EventsPageClient 
          initialEvents={events} 
          categories={categories} 
        />
      </div>
    </div>
  );
}
