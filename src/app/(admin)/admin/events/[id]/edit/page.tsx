import { notFound } from 'next/navigation';
import { getEventByIdAdmin, getAllCategoriesAdmin } from '@/features/admin/service';
import { EditEventForm } from './EditEventForm';

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [event, categories] = await Promise.all([
    getEventByIdAdmin(id),
    getAllCategoriesAdmin(),
  ]);

  if (!event) {
    notFound();
  }

  // Serialize Decimal for Client Component
  const serializedEvent = {
    ...event,
    registrationFee: Number(event.registrationFee),
  };

  return (
    <div className="max-w-7xl mx-auto py-4">
      <EditEventForm event={serializedEvent} categories={categories} />
    </div>
  );
}
