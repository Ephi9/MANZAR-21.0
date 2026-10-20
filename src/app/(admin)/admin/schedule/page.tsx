import { getAllEventsAdmin } from '@/features/admin/service';
import ScheduleClient from './ScheduleClient';

export const metadata = {
  title: 'Festival Schedule & Timeline — MANZAR 21.0 Admin',
  description: 'Manage festival event schedules, venues, and timings.',
};

export default async function AdminSchedulePage() {
  const events = await getAllEventsAdmin();

  const formattedEvents = events.map((e) => ({
    id: e.id,
    slug: e.slug,
    title: e.title,
    venue: e.venue || 'TBA',
    startDate: e.startDate.toISOString(),
    endDate: e.endDate.toISOString(),
    status: e.status,
    categoryName: e.category?.name || 'General',
    categoryColor: e.category?.color || '#6366f1',
    capacity: e.capacity,
    soldCount: e.soldCount,
  }));

  return <ScheduleClient initialEvents={formattedEvents} />;
}
