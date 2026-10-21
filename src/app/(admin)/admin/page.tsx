import Link from "next/link";
import { getAdminStats, getRecentRegistrations, getRecentCheckIns } from "@/features/admin/service";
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
  ExternalLink,
  Sparkles,
  Clock,
  ShieldCheck,
  TrendingUp,
  MapPin,
  Flame,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export const dynamic = "force-dynamic";

function StatusBadge({ status }: { status: string }) {
  const s = status.toUpperCase();
  if (s === "CONFIRMED") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        Confirmed
      </span>
    );
  }
  if (s === "PENDING") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
        Pending
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono font-semibold bg-slate-800 text-slate-400 border border-slate-700">
      {status}
    </span>
  );
}

export default async function AdminDashboardPage() {
  const [stats, recentRegistrations, recentCheckIns] = await Promise.all([
    getAdminStats(),
    getRecentRegistrations(6).catch(() => []),
    getRecentCheckIns(6).catch(() => []),
  ]);

  const confirmedRatio =
    stats.totalRegistrations > 0
      ? Math.round((stats.confirmedRegistrations / stats.totalRegistrations) * 100)
      : 100;

  const checkInRatio =
    stats.ticketsIssued > 0
      ? Math.round((stats.checkInsCount / stats.ticketsIssued) * 100)
      : 0;

  const statCards = [
    {
      label: "Total Registrations",
      value: (stats.totalRegistrations ?? 0).toLocaleString(),
      subtext: `${confirmedRatio}% confirmed status`,
      icon: Users,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/20",
    },
    {
      label: "Festival Events",
      value: stats.totalEvents ?? 0,
      subtext: "Published & archive stages",
      icon: Calendar,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
    },
    {
      label: "Festival Revenue",
      value: `₹${(stats.revenue ?? 0).toLocaleString()}`,
      subtext: "Succeeded pass transactions",
      icon: IndianRupee,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      label: "Live Gate Check-Ins",
      value: (stats.checkInsCount ?? 0).toLocaleString(),
      subtext: `${checkInRatio}% gate redemption rate`,
      icon: CheckCircle2,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      label: "Delegate Passes Issued",
      value: (stats.ticketsIssued ?? 0).toLocaleString(),
      subtext: "Unique security QR tokens",
      icon: Ticket,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
      border: "border-pink-500/20",
    },
    {
      label: "Collegiate Attendees",
      value: (stats.totalUsers ?? 0).toLocaleString(),
      subtext: "ICT & inter-college delegates",
      icon: UserPlus,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/20",
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Branded Festival Edition Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0E1322] via-[#0B0F19] to-[#0A0D16] border border-slate-800/80 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase font-mono tracking-wider bg-gradient-to-r from-indigo-500/20 to-violet-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                MANZAR 21.0 • ICT Mumbai
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Planning & Attendee Onboarding
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Festival Operations Control
            </h1>

            <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap pt-1">
              <span className="text-slate-300">
                <strong>Secretaries:</strong> Shreeya Giripunje &amp; Arnav Gupta
              </span>
              <span>•</span>
              <span className="text-slate-400">
                Institute of Chemical Technology, Matunga, Mumbai
              </span>
            </div>
          </div>

          {/* Quick Festival Operation Launchpad */}
          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            <Link
              href="/admin/events/new"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-600 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all duration-200"
            >
              <Plus className="w-4 h-4" /> Add Event
            </Link>
            <Link
              href="/admin/check-in"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-600/20 transition-all duration-200"
            >
              <ScanLine className="w-4 h-4" /> Gate Scanner
            </Link>
            <Link
              href="/admin/schedule"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold rounded-xl border border-slate-700 transition-colors"
            >
              <Clock className="w-4 h-4 text-indigo-400" /> Schedule
            </Link>
            <Link
              href="/admin/registrations"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold rounded-xl border border-slate-700 transition-colors"
            >
              <Users className="w-4 h-4 text-cyan-400" /> Attendees
            </Link>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold rounded-xl border border-slate-800 transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-slate-400" /> Site
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 xl:gap-5">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="bg-slate-900/70 border border-slate-800/80 hover:border-slate-700/80 p-5 rounded-2xl flex items-start justify-between gap-4 transition-all duration-200 group shadow-sm hover:shadow-md"
            >
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-400">{stat.label}</p>
                <p className="text-2xl font-extrabold text-white tracking-tight">{stat.value}</p>
                <p className="text-[11px] text-slate-500 font-medium">{stat.subtext}</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.border} border shrink-0`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Data Streams: Recent Registrations & Gate Check-Ins */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Registrations Table */}
        <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl shadow-black/20 flex flex-col">
          <div className="p-5 border-b border-slate-800/80 flex justify-between items-center bg-slate-950/40">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-400" />
              <h2 className="text-base font-bold text-white">Recent Attendee Registrations</h2>
            </div>
            <Link
              href="/admin/registrations"
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
            >
              View all ({stats.totalRegistrations}) →
            </Link>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800/60 uppercase font-mono">
                <tr>
                  <th className="px-5 py-3 font-semibold">Attendee</th>
                  <th className="px-5 py-3 font-semibold">Festival Event</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold text-right">Registered</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                {recentRegistrations.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-10 text-center text-slate-500">
                      No attendee registrations recorded yet.
                    </td>
                  </tr>
                ) : (
                  recentRegistrations.map((reg: any) => (
                    <tr key={reg.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-white">{reg.user?.name || "Student Delegate"}</div>
                        <div className="text-[11px] text-slate-500 truncate max-w-[150px]">
                          {reg.user?.email || "N/A"}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-slate-200 font-medium truncate max-w-[160px]">
                        {reg.event?.title || "Festival Event"}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={reg.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right text-slate-400 whitespace-nowrap font-mono text-[11px]">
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
        <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl shadow-black/20 flex flex-col">
          <div className="p-5 border-b border-slate-800/80 flex justify-between items-center bg-slate-950/40">
            <div className="flex items-center gap-2">
              <ScanLine className="w-4 h-4 text-emerald-400" />
              <h2 className="text-base font-bold text-white">Live Gate Verification Activity</h2>
            </div>
            <Link
              href="/admin/check-in"
              className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold"
            >
              Open Gate Scanner →
            </Link>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800/60 uppercase font-mono">
                <tr>
                  <th className="px-5 py-3 font-semibold">Attendee</th>
                  <th className="px-5 py-3 font-semibold">Event / Stage</th>
                  <th className="px-5 py-3 font-semibold text-right">Checked In</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                {recentCheckIns.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-5 py-10 text-center text-slate-500">
                      No gate check-ins verified yet today.
                    </td>
                  </tr>
                ) : (
                  recentCheckIns.map((checkIn: any) => (
                    <tr key={checkIn.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-white">
                          {checkIn.registration?.user?.name || "Student Delegate"}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate max-w-[150px]">
                          {checkIn.registration?.user?.email || "Verified Delegate"}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-slate-200 font-medium truncate max-w-[160px]">
                        {checkIn.registration?.event?.title || "Arena Stage"}
                      </td>
                      <td className="px-5 py-3.5 text-right text-emerald-400 whitespace-nowrap font-mono text-[11px]">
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
