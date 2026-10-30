import Link from "next/link";
import { getAdminStats, getRecentRegistrations, getRecentCheckIns, getSiteContentByKeyAdmin } from "@/features/admin/service";
import { CloudflareToggleWidget } from "@/features/admin/components/CloudflareToggleWidget";
import {
  Users,
  Calendar,
  IndianRupee,
  CheckCircle2,
  Ticket,
  UserPlus,
  Plus,
  ScanLine,
  ExternalLink,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export const dynamic = "force-dynamic";

function StatusBadge({ status }: { status: string }) {
  const s = status.toUpperCase();
  if (s === "CONFIRMED") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        Confirmed
      </span>
    );
  }
  if (s === "PENDING") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
        Pending
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-slate-800 text-slate-400 border border-slate-700">
      {status}
    </span>
  );
}

export default async function AdminDashboardPage() {
  const [stats, recentRegistrations, recentCheckIns, cfContent] = await Promise.all([
    getAdminStats(),
    getRecentRegistrations(6).catch(() => []),
    getRecentCheckIns(6).catch(() => []),
    getSiteContentByKeyAdmin("maintenance_cloudflare").catch(() => null),
  ]);
  const cfEnabled = (cfContent?.value as { enabled?: boolean } | null)?.enabled === true;

  const confirmedRatio =
    stats.totalRegistrations > 0
      ? Math.round((stats.confirmedRegistrations / stats.totalRegistrations) * 100)
      : 100;

  const checkInRatio =
    stats.ticketsIssued > 0
      ? Math.round((stats.checkInsCount / stats.ticketsIssued) * 100)
      : 0;

  const kpis = [
    {
      label: "Total Registrations",
      value: (stats.totalRegistrations ?? 0).toLocaleString(),
      subtext: `${confirmedRatio}% confirmed status`,
      icon: Users,
    },
    {
      label: "Festival Revenue",
      value: `₹${(stats.revenue ?? 0).toLocaleString()}`,
      subtext: "Completed pass payments",
      icon: IndianRupee,
    },
    {
      label: "Gate Check-Ins",
      value: (stats.checkInsCount ?? 0).toLocaleString(),
      subtext: `${checkInRatio}% scan rate`,
      icon: CheckCircle2,
    },
    {
      label: "Active Events",
      value: stats.totalEvents ?? 0,
      subtext: "Competitions & pronite stages",
      icon: Calendar,
    },
    {
      label: "Passes Issued",
      value: (stats.ticketsIssued ?? 0).toLocaleString(),
      subtext: "Unique security tokens",
      icon: Ticket,
    },
    {
      label: "Registered Delegates",
      value: (stats.totalUsers ?? 0).toLocaleString(),
      subtext: "ICT & visiting colleges",
      icon: UserPlus,
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Executive Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-white">Overview</h1>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60 font-medium">
              MANZAR 21.0
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Festival operations at Institute of Chemical Technology (ICT), Mumbai.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/events/new"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-colors shadow-xs"
          >
            <Plus size={13} />
            <span>New Event</span>
          </Link>
          <Link
            href="/admin/check-in"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 rounded-lg text-xs font-medium transition-colors"
          >
            <ScanLine size={13} />
            <span>Gate Scanner</span>
          </Link>
          <Link
            href="/admin/registrations"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 rounded-lg text-xs font-medium transition-colors"
          >
            <Users size={13} />
            <span>Registrations</span>
          </Link>
        </div>
      </div>

      {/* Cloudflare Error Mode Toggle */}
      <CloudflareToggleWidget initialEnabled={cfEnabled} />

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-[#0C0F17] border border-slate-800/80 p-4 rounded-xl flex items-start justify-between gap-4 hover:border-slate-700/80 transition-colors"
            >
              <div>
                <p className="text-xs font-medium text-slate-400">{kpi.label}</p>
                <p className="text-2xl font-bold text-white tracking-tight mt-1 font-mono">
                  {kpi.value}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{kpi.subtext}</p>
              </div>
              <div className="p-2 rounded-lg bg-slate-800/60 text-slate-400 border border-slate-700/50">
                <Icon size={16} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Tables Row: Recent Registrations & Gate Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Registrations Table */}
        <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-800/80 flex justify-between items-center bg-slate-900/40">
            <div>
              <h2 className="text-sm font-semibold text-white">Recent Registrations</h2>
              <p className="text-[11px] text-slate-500">Latest delegate signups</p>
            </div>
            <Link
              href="/admin/registrations"
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-950/60 text-slate-500 border-b border-slate-800/80 uppercase font-mono text-[10px]">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Attendee</th>
                  <th className="px-4 py-2.5 font-medium">Event</th>
                  <th className="px-4 py-2.5 font-medium">Status</th>
                  <th className="px-4 py-2.5 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                {recentRegistrations.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                      No registrations recorded yet.
                    </td>
                  </tr>
                ) : (
                  recentRegistrations.map((reg: any) => (
                    <tr key={reg.id} className="hover:bg-slate-800/20 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-medium text-white">{reg.user?.name || "Student"}</div>
                        <div className="text-[10px] text-slate-500 truncate max-w-[140px]">
                          {reg.user?.email || "N/A"}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-300 font-medium truncate max-w-[150px]">
                        {reg.event?.title || "Event"}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={reg.status} />
                      </td>
                      <td className="px-4 py-3 text-right text-slate-500 whitespace-nowrap font-mono text-[10px]">
                        {formatDistanceToNow(new Date(reg.createdAt), { addSuffix: true })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Gate Check-Ins Table */}
        <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-800/80 flex justify-between items-center bg-slate-900/40">
            <div>
              <h2 className="text-sm font-semibold text-white">Live Gate Activity</h2>
              <p className="text-[11px] text-slate-500">Recent entrance verifications</p>
            </div>
            <Link
              href="/admin/check-in"
              className="text-xs text-emerald-400 hover:text-emerald-300 font-medium inline-flex items-center gap-1"
            >
              <span>Scanner</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-950/60 text-slate-500 border-b border-slate-800/80 uppercase font-mono text-[10px]">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Attendee</th>
                  <th className="px-4 py-2.5 font-medium">Venue / Stage</th>
                  <th className="px-4 py-2.5 font-medium text-right">Verified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                {recentCheckIns.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-4 py-8 text-center text-slate-500">
                      No gate check-ins verified yet today.
                    </td>
                  </tr>
                ) : (
                  recentCheckIns.map((checkIn: any) => (
                    <tr key={checkIn.id} className="hover:bg-slate-800/20 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-medium text-white">
                          {checkIn.registration?.user?.name || "Student"}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate max-w-[140px]">
                          {checkIn.registration?.user?.email || "N/A"}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-300 font-medium truncate max-w-[150px]">
                        {checkIn.registration?.event?.title || "Arena Stage"}
                      </td>
                      <td className="px-4 py-3 text-right text-emerald-400 whitespace-nowrap font-mono text-[10px]">
                        {checkIn.checkedInAt
                          ? formatDistanceToNow(new Date(checkIn.checkedInAt), { addSuffix: true })
                          : "Just now"}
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
