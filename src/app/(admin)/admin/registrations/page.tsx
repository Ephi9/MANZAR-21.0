import { getRegistrationsAdmin } from "@/features/admin/service";

export default async function AdminRegistrationsPage() {
  const registrations = await getRegistrationsAdmin();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Registrations</h1>
          <p className="text-slate-400">View and export all attendee registrations.</p>
        </div>
        <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-md font-medium transition-colors">
          Export CSV
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex gap-4">
          <input type="text" placeholder="Search by name or email..." className="flex-1 bg-slate-950 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500" />
          <select className="bg-slate-950 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500">
            <option>All Events</option>
          </select>
          <select className="bg-slate-950 border border-slate-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-blue-500">
            <option>All Status</option>
            <option>Confirmed</option>
            <option>Pending</option>
          </select>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-950 text-slate-400">
            <tr>
              <th className="px-6 py-4 font-medium">Attendee</th>
              <th className="px-6 py-4 font-medium">Event</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {registrations.map((reg: any) => (
              <tr key={reg.id} className="hover:bg-slate-800/50">
                <td className="px-6 py-4 text-white">
                  <div className="font-medium">{reg.user?.name || "Unknown"}</div>
                  <div className="text-xs text-slate-500">{reg.user?.email}</div>
                </td>
                <td className="px-6 py-4 text-slate-300">{reg.event?.title}</td>
                <td className="px-6 py-4 text-slate-400">{new Date(reg.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {reg.status || "CONFIRMED"}
                  </span>
                </td>
              </tr>
            ))}
            {registrations.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                  No registrations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
