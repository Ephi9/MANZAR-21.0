import { getAllEventsAdmin } from '@/features/admin/service';
import EventsClient, { AdminEventItem } from './EventsClient';

export const metadata = {
  title: 'Events Management — MANZAR 21.0 Admin',
  description: 'Manage festival events, capacities, and settings.',
};

export default async function AdminEventsPage() {
  const events = await getAllEventsAdmin();

  const formattedEvents: AdminEventItem[] = events.map((e) => ({
    id: e.id,
    slug: e.slug,
    title: e.title,
    description: e.description,
    venue: e.venue || 'TBA',
    startDate: e.startDate.toISOString(),
    endDate: e.endDate.toISOString(),
    status: e.status,
    capacity: e.capacity,
    soldCount: e.soldCount,
    registrationFee: Number(e.registrationFee),
    categoryName: e.category?.name || 'Uncategorized',
    coordinatorName: e.coordinator?.name,
  }));

  return <EventsClient initialEvents={formattedEvents} />;
}
