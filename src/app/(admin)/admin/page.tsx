import Link from "next/link";
import { getAdminStats } from "@/features/admin/service";

export default async function AdminDashboardPage() {
  const stats = await getAdminStats();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Overview</h1>
        <p className="text-slate-400">Key metrics and recent activity for MANZAR.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <h3 className="text-slate-400 text-sm font-medium mb-1">Total Registrations</h3>
          <p className="text-3xl font-bold text-white">{stats.totalRegistrations}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <h3 className="text-slate-400 text-sm font-medium mb-1">Revenue</h3>
          <p className="text-3xl font-bold text-emerald-400">₹{stats.revenue}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <h3 className="text-slate-400 text-sm font-medium mb-1">Active Events</h3>
          <p className="text-3xl font-bold text-white">{stats.totalEvents}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <h3 className="text-slate-400 text-sm font-medium mb-1">Scanned Attendees</h3>
          <p className="text-3xl font-bold text-blue-400">{stats.checkInsCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/admin/events/new" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors">
              Create Event
            </Link>
            <Link href="/admin/check-in" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md font-medium transition-colors">
              Launch Scanner
            </Link>
          </div>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Recent Registrations</h2>
          <div className="text-sm text-slate-400">
            Fetching recent registrations...
          </div>
        </div>
      </div>
    </div>
  );
}
