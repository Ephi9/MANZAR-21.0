import { getAllCategoriesAdmin } from '@/features/admin/service';
import { NewEventForm } from './NewEventForm';

export default async function NewEventPage() {
  const categories = await getAllCategoriesAdmin();

  return (
    <div className="max-w-7xl mx-auto py-4">
      <NewEventForm categories={categories} />
    </div>
  );
}
