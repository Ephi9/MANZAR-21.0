import Link from 'next/link';
import { getAllEventsAdmin } from '@/features/admin/service';
import { formatCurrency } from '@/lib/utils';

export default async function AdminEventsPage() {
  const events = await getAllEventsAdmin();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Events Management</h1>
          <p className="text-slate-400">Manage festival events, capacities, and settings.</p>
        </div>
        <Link href="/admin/events/new" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition-colors">
          + Create Event
        </Link>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-950 text-slate-400">
            <tr>
              <th className="px-6 py-4 font-medium">Event Name</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Registrations</th>
              <th className="px-6 py-4 font-medium">Fee</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {events.map((event) => (
              <tr key={event.id} className="hover:bg-slate-800/50">
                <td className="px-6 py-4 text-white font-medium">{event.title}</td>
                <td className="px-6 py-4 text-slate-300">{event.category?.name || 'Uncategorized'}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    event.status === 'PUBLISHED'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : event.status === 'COMPLETED'
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    {event.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-300">
                  {event.soldCount} / {event.capacity}
                </td>
                <td className="px-6 py-4 text-slate-300">{formatCurrency(Number(event.registrationFee))}</td>
                <td className="px-6 py-4 text-right space-x-3">
                  <Link href={`/admin/events/${event.id}/edit`} className="text-indigo-400 hover:text-indigo-300 font-medium">Edit</Link>
                  <Link href={`/events/${event.slug}`} target="_blank" className="text-slate-400 hover:text-white font-medium">View</Link>
                </td>
              </tr>
            ))}
            {events.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                  No events found. Create one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
