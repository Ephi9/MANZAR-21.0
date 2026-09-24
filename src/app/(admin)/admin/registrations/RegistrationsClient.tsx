"use client";

import { useState, useMemo } from "react";
import { format } from "date-fns";
import { Search, Filter, FileSpreadsheet } from "lucide-react";
import { exportCSVAction } from "@/features/admin/actions";

type Registration = {
  id: string;
  status: string;
  createdAt: Date | string;
  ticket: { code: string; status: string } | null;
  user: { name: string; email: string; phone: string; college: string };
  event: { title: string };
};

export default function RegistrationsClient({ initialData }: { initialData: Registration[] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [eventFilter, setEventFilter] = useState("ALL");
  const [isExporting, setIsExporting] = useState(false);

  const uniqueEvents = useMemo(() => {
    const events = new Set(initialData.map((r) => r.event.title));
    return Array.from(events).sort();
  }, [initialData]);

  const filteredData = useMemo(() => {
    return initialData.filter((reg) => {
      const matchesSearch = 
        reg.user.name.toLowerCase().includes(search.toLowerCase()) || 
        reg.user.email.toLowerCase().includes(search.toLowerCase());
      
      const matchesStatus = statusFilter === "ALL" || reg.status === statusFilter;
      const matchesEvent = eventFilter === "ALL" || reg.event.title === eventFilter;

      return matchesSearch && matchesStatus && matchesEvent;
    });
  }, [initialData, search, statusFilter, eventFilter]);

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const res = await exportCSVAction({});
      if (res?.data?.csv) {
        const blob = new Blob([res.data.csv], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `registrations-${format(new Date(), 'yyyy-MM-dd')}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      } else {
        alert("Export failed or returned empty data.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred during export.");
    } finally {
      setIsExporting(false);
    }
  };

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'CONFIRMED': return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case 'PENDING': return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case 'CANCELLED': return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      default: return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters and Actions */}
      <div className="flex flex-col md:flex-row gap-4 items-end bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <div className="flex-1 w-full relative">
          <label className="text-xs font-medium text-slate-400 mb-1 block">Search Attendee</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Name or Email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div className="w-full md:w-48">
          <label className="text-xs font-medium text-slate-400 mb-1 block">Status</label>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 appearance-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="PENDING">Pending</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        <div className="w-full md:w-64">
          <label className="text-xs font-medium text-slate-400 mb-1 block">Event</label>
          <select 
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 appearance-none"
          >
            <option value="ALL">All Events</option>
            {uniqueEvents.map(event => (
              <option key={event} value={event}>{event}</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleExport}
          disabled={isExporting}
          className="w-full md:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors h-[38px]"
        >
          {isExporting ? <span className="animate-spin text-lg leading-none">⟳</span> : <FileSpreadsheet className="w-4 h-4" />}
          <span>{isExporting ? 'Exporting...' : 'Export CSV'}</span>
        </button>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-sm">
        <p className="text-slate-400">
          Showing <strong className="text-white">{filteredData.length}</strong> of <strong className="text-white">{initialData.length}</strong> total registrations.
        </p>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-medium">Attendee</th>
                <th className="px-6 py-4 font-medium">Phone & College</th>
                <th className="px-6 py-4 font-medium">Event</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Ticket Code</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Filter className="w-8 h-8 text-slate-700" />
                      <p>No registrations found matching your filters.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredData.map((reg) => (
                  <tr key={reg.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{reg.user.name}</div>
                      <div className="text-xs text-slate-500">{reg.user.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-slate-300">{reg.user.phone}</div>
                      <div className="text-xs text-slate-500 truncate max-w-[150px]" title={reg.user.college}>{reg.user.college}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">
                      {reg.event.title}
                    </td>
                    <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                      {format(new Date(reg.createdAt), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getStatusStyle(reg.status)}`}>
                        {reg.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {reg.ticket ? (
                        <div className="inline-block px-2 py-1 bg-slate-950 border border-slate-800 rounded text-xs font-mono text-slate-300">
                          {reg.ticket.code}
                        </div>
                      ) : (
                        <span className="text-slate-600 text-xs italic">-</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
