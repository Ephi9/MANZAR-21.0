import Link from "next/link";
import { 
  Users, 
  Calendar, 
  IndianRupee, 
  CheckCircle2, 
  Ticket, 
  UserPlus,
  Plus,
  ScanLine,
  Download,
  ExternalLink
} from "lucide-react";
import { 
  getAdminStats, 
  getRecentRegistrations, 
  getRecentCheckIns 
} from "@/features/admin/service";
import { formatDistanceToNow } from "date-fns";

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    CONFIRMED: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    PENDING: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    CANCELLED: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  };
  const style = styles[status] || "bg-slate-500/10 text-slate-400 border-slate-500/20";
  return (
    <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${style}`}>
      {status}
    </span>
  );
}

export default async function AdminDashboardPage() {
  const [stats, recentRegistrations, recentCheckIns] = await Promise.all([
    getAdminStats(),
    getRecentRegistrations(5).catch(() => []),
    getRecentCheckIns(5).catch(() => []),
  ]);

  const statCards = [
    { label: "Total Registrations", value: stats.totalRegistrations ?? 0, icon: Users, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Active Events", value: stats.totalEvents ?? 0, icon: Calendar, color: "text-purple-400", bg: "bg-purple-500/10" },
    { label: "Total Revenue", value: `₹${(stats.revenue ?? 0).toLocaleString()}`, icon: IndianRupee, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Check-Ins", value: stats.checkInsCount ?? 0, icon: CheckCircle2, color: "text-amber-400", bg: "bg-amber-500/10" },
    { label: "Tickets Issued", value: stats.ticketsIssued ?? 0, icon: Ticket, color: "text-pink-400", bg: "bg-pink-500/10" },
    { label: "Registered Users", value: stats.totalUsers ?? 0, icon: UserPlus, color: "text-cyan-400", bg: "bg-cyan-500/10" },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Overview</h1>
          <p className="text-slate-400 mt-1">Key metrics and recent activity across MANZAR.</p>
        </div>
        
        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/events/new" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
            <Plus className="w-4 h-4" /> Create Event
          </Link>
          <Link href="/admin/check-in" className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors">
            <ScanLine className="w-4 h-4" /> Scanner
          </Link>
          <Link href="/admin/registrations" className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-medium rounded-lg transition-colors">
            <Download className="w-4 h-4" /> Export
          </Link>
          <Link href="/" target="_blank" className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-medium rounded-lg transition-colors">
            <ExternalLink className="w-4 h-4" /> View Site
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 xl:gap-6">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Registrations Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-white">Recent Registrations</h2>
            <Link href="/admin/registrations" className="text-sm text-blue-400 hover:text-blue-300 font-medium">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4 font-medium">Attendee</th>
                  <th className="px-6 py-4 font-medium">Event</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                {recentRegistrations.length === 0 ? (
                  <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-500">No recent registrations</td></tr>
                ) : (
                  recentRegistrations.map((reg: any) => (
                    <tr key={reg.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-white">{reg.user?.name || 'Unknown'}</div>
                        <div className="text-xs text-slate-500">{reg.user?.email || 'N/A'}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-300">{reg.event?.title || 'Unknown Event'}</td>
                      <td className="px-6 py-4"><StatusBadge status={reg.status} /></td>
                      <td className="px-6 py-4 text-right text-slate-500 whitespace-nowrap">
                        {formatDistanceToNow(new Date(reg.createdAt), { addSuffix: true })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Check-Ins Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-white">Recent Check-Ins</h2>
            <Link href="/admin/registrations" className="text-sm text-emerald-400 hover:text-emerald-300 font-medium">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4 font-medium">Attendee</th>
                  <th className="px-6 py-4 font-medium">Event</th>
                  <th className="px-6 py-4 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                {recentCheckIns.length === 0 ? (
                  <tr><td colSpan={3} className="px-6 py-8 text-center text-slate-500">No recent check-ins</td></tr>
                ) : (
                  recentCheckIns.map((checkIn: any) => (
                    <tr key={checkIn.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-white">{checkIn.registration?.user?.name || 'Unknown'}</div>
                        <div className="text-xs text-slate-500">{checkIn.registration?.user?.email || 'N/A'}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-300">{checkIn.registration?.event?.title || 'Unknown Event'}</td>
                      <td className="px-6 py-4 text-right text-slate-500 whitespace-nowrap">
                        {checkIn.checkedInAt ? formatDistanceToNow(new Date(checkIn.checkedInAt), { addSuffix: true }) : 'Just now'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
