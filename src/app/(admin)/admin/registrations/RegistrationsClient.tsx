"use client";

import { useState, useMemo, useEffect } from "react";
import { format } from "date-fns";
import Link from "next/link";
import {
  Search,
  Filter,
  FileSpreadsheet,
  RefreshCw,
  Copy,
  Check,
  Settings2,
  ExternalLink,
  X,
  Code2,
} from "lucide-react";
import {
  exportCSVAction,
  syncGoogleSheetsAction,
  getGoogleSheetsInfoAction,
  saveGoogleSheetWebhookAction,
} from "@/features/admin/actions";

type Registration = {
  id: string;
  status: string;
  createdAt: Date | string;
  ticket: { code: string; status: string } | null;
  user: { name: string; email: string; phone: string; college: string };
  event: { title: string };
};

export default function RegistrationsClient({ initialData }: { initialData: Registration[] }) {
  const [registrations, setRegistrations] = useState<Registration[]>(initialData);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [eventFilter, setEventFilter] = useState("ALL");
  const [isExporting, setIsExporting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);

  // Webhook settings modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [webhookUrlInput, setWebhookUrlInput] = useState("");
  const [scriptTemplate, setScriptTemplate] = useState("");
  const [copiedLiveFormula, setCopiedLiveFormula] = useState(false);
  const [copiedInitialFormula, setCopiedInitialFormula] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    // Load existing sheets webhook info
    getGoogleSheetsInfoAction({}).then((res) => {
      if (res?.data) {
        if (res.data.webhookUrl) setWebhookUrlInput(res.data.webhookUrl);
        if (res.data.scriptTemplate) setScriptTemplate(res.data.scriptTemplate);
      }
    });
  }, []);

  const uniqueEvents = useMemo(() => {
    const events = new Set(registrations.map((r) => r.event.title));
    return Array.from(events).sort((a, b) => a.localeCompare(b));
  }, [registrations]);

  
  const stats = useMemo(() => {
    return {
      total: registrations.length,
      confirmed: registrations.filter((r) => r.status === "CONFIRMED").length,
      pending: registrations.filter((r) => r.status === "PENDING").length,
      cancelled: registrations.filter((r) => r.status === "CANCELLED").length,
    };
  }, [registrations]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/registrations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setRegistrations((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
        );
      }
    } catch (err) {
      console.error("Failed to update registration status:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredData = useMemo(() => {
    return registrations.filter((reg) => {
      const matchesSearch =
        reg.user.name.toLowerCase().includes(search.toLowerCase()) ||
        reg.user.email.toLowerCase().includes(search.toLowerCase()) ||
        (reg.user.college && reg.user.college.toLowerCase().includes(search.toLowerCase())) ||
        (reg.ticket?.code && reg.ticket.code.toLowerCase().includes(search.toLowerCase()));

      const matchesStatus = statusFilter === "ALL" || reg.status === statusFilter;
      const matchesEvent = eventFilter === "ALL" || reg.event.title === eventFilter;

      return matchesSearch && matchesStatus && matchesEvent;
    });
  }, [registrations, search, statusFilter, eventFilter]);

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const res = await exportCSVAction({});
      if (res?.data?.csv) {
        const blob = new Blob([res.data.csv], { type: "text/csv;charset=utf-8;" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `registrations-${format(new Date(), "yyyy-MM-dd")}.csv`;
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

  const handleManualSync = async () => {
    try {
      setIsSyncing(true);
      setSyncStatus("Syncing to Google Sheets...");
      const res = await syncGoogleSheetsAction({});
      if (res?.data?.success) {
        setSyncStatus(`Synced ${res.data.syncedCount} records to Google Sheets!`);
        setTimeout(() => setSyncStatus(null), 4000);
      } else {
        setSyncStatus(res?.data?.message || "Sync completed with warnings.");
      }
    } catch (err: any) {
      setSyncStatus(`Sync error: ${err.message}`);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleSaveWebhook = async () => {
    try {
      await saveGoogleSheetWebhookAction({ webhookUrl: webhookUrlInput });
      alert("Google Sheets Webhook URL saved successfully!");
      setIsModalOpen(false);
    } catch (err: any) {
      alert(`Failed to save webhook: ${err.message}`);
    }
  };

  const originUrl = typeof window !== "undefined" ? window.location.origin : "https://manzar21.me";
  const liveFormula = `=IMPORTDATA("${originUrl}/api/sheets/live?tab=live")`;
  const initialFormula = `=IMPORTDATA("${originUrl}/api/sheets/live?tab=initial")`;

  const copyToClipboard = (text: string, setter: (val: boolean) => void) => {
    void navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 2000);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "PENDING":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "CANCELLED":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
  };

  return (
    <div className="space-y-6">
      {/* Google Sheets Live Sync Control Banner */}
      <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
              Excel / Google Sheets Live Sync Active
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white">
            Dual-Tab Real-Time Sync & Live Feeds
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            Tab 1 (<strong>Live_Attendees</strong>) receives real-time updates on registration & gate check-ins. Tab 2 (<strong>First_Time_Responses</strong>) strictly preserves immutable initial submissions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => copyToClipboard(liveFormula, setCopiedLiveFormula)}
            className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-xs font-mono font-semibold text-emerald-300 transition-all flex items-center gap-1.5 cursor-pointer"
            title="Copy formula for Tab 1: Live Adaptive Sheet"
          >
            {copiedLiveFormula ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLiveFormula ? "Copied Live Formula!" : "Copy Live Tab Formula"}</span>
          </button>

          <button
            type="button"
            onClick={() => copyToClipboard(initialFormula, setCopiedInitialFormula)}
            className="px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-xs font-mono font-semibold text-indigo-300 transition-all flex items-center gap-1.5 cursor-pointer"
            title="Copy formula for Tab 2: Secondary Initial Copy Sheet"
          >
            {copiedInitialFormula ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedInitialFormula ? "Copied Initial Formula!" : "Copy Initial Tab Formula"}</span>
          </button>

          <button
            type="button"
            onClick={handleManualSync}
            disabled={isSyncing}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-white transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin text-amber-400" : ""}`} />
            <span>{isSyncing ? "Syncing..." : "Sync All to Sheets"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Google Sheets Webhook & Apps Script Settings"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {syncStatus && (
        <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-xs font-mono flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{syncStatus}</span>
        </div>
      )}

      {/* Filters and Actions */}
      <div className="flex flex-col md:flex-row gap-4 items-end bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <div className="flex-1 w-full relative">
          <label htmlFor="reg-search" className="text-xs font-medium text-slate-400 mb-1 block">
            Search Attendee / User Key
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              id="reg-search"
              type="text"
              placeholder="Name, Email, or User Key (MNZ21-...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-amber-400 transition-colors font-mono placeholder:font-sans"
            />
          </div>
        </div>

        <div className="w-full md:w-48">
          <label htmlFor="reg-status-filter" className="text-xs font-medium text-slate-400 mb-1 block">Status</label>
          <select
            id="reg-status-filter"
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
          <label htmlFor="reg-event-filter" className="text-xs font-medium text-slate-400 mb-1 block">Event</label>
          <select
            id="reg-event-filter"
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 appearance-none"
          >
            <option value="ALL">All Events</option>
            {uniqueEvents.map((event) => (
              <option key={event} value={event}>
                {event}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleExport}
          disabled={isExporting}
          className="w-full md:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors h-[38px] cursor-pointer"
        >
          {isExporting ? (
            <span className="animate-spin text-lg leading-none">⟳</span>
          ) : (
            <FileSpreadsheet className="w-4 h-4" />
          )}
          <span>{isExporting ? "Exporting..." : "Export CSV"}</span>
        </button>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-sm">
        <p className="text-slate-400">
          Showing <strong className="text-white">{filteredData.length}</strong> of{" "}
          <strong className="text-white">{initialData.length}</strong> total registrations.
        </p>
        <Link
          href="/verify"
          target="_blank"
          className="text-xs font-mono text-amber-400 hover:underline inline-flex items-center gap-1"
        >
          <span>Open Public Verify Portal</span>
          <ExternalLink className="w-3 h-3" />
        </Link>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-medium">Attendee</th>
                <th className="px-6 py-4 font-medium">Phone & Category</th>
                <th className="px-6 py-4 font-medium">Event</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">User Key / Pass</th>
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
                      <div className="text-slate-300 font-mono text-xs">{reg.user.phone}</div>
                      <div
                        className="text-xs text-amber-300/80 truncate max-w-[170px]"
                        title={reg.user.college}
                      >
                        {reg.user.college}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">{reg.event.title}</td>
                    <td className="px-6 py-4 text-slate-500 whitespace-nowrap text-xs font-mono">
                      {format(new Date(reg.createdAt), "MMM dd, yyyy")}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <select
                          value={reg.status}
                          disabled={updatingId === reg.id}
                          onChange={(e) => handleStatusChange(reg.id, e.target.value)}
                          className={`px-2 py-1 text-xs font-mono font-bold rounded-lg border bg-slate-950 focus:outline-none transition-colors cursor-pointer disabled:opacity-50 ${getStatusStyle(
                            reg.status
                          )}`}
                        >
                          <option value="CONFIRMED" className="bg-slate-900 text-emerald-400">CONFIRMED</option>
                          <option value="PENDING" className="bg-slate-900 text-amber-400">PENDING</option>
                          <option value="CANCELLED" className="bg-slate-900 text-rose-400">CANCELLED</option>
                        </select>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {reg.ticket ? (
                        <Link
                          href={`/verify/${reg.ticket.code}`}
                          target="_blank"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-700/80 rounded text-xs font-mono font-bold text-amber-300 hover:text-white transition-colors"
                          title="Click to view gate verification"
                        >
                          <span>{reg.ticket.code}</span>
                          <ExternalLink className="w-3 h-3 opacity-60" />
                        </Link>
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

      {/* Google Sheets Webhook Configuration & Apps Script Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="google-sheets-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close modal overlay"
            className="fixed inset-0 bg-black/80 backdrop-blur-sm cursor-default w-full h-full border-0 p-0"
            onClick={() => setIsModalOpen(false)}
          />
          <div
            className="relative z-10 w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-emerald-400" />
                <h3 id="google-sheets-modal-title" className="text-lg font-bold text-white font-heading">
                  Google Sheets Real-Time Sync Setup
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live Webhook URL Configuration */}
            <div className="space-y-2">
              <label htmlFor="reg-webhook-input" className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider block">
                Google Apps Script Web App URL (Optional for Direct Webhook)
              </label>
              <div className="flex gap-2">
                <input
                  id="reg-webhook-input"
                  type="url"
                  value={webhookUrlInput}
                  onChange={(e) => setWebhookUrlInput(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white font-mono placeholder:font-sans focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={handleSaveWebhook}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  Save URL
                </button>
              </div>
              <p className="text-[11px] text-slate-400">
                When provided, new attendee signups and gate check-ins will trigger instantaneous updates directly in your Google Sheet tabs.
              </p>
            </div>

            {/* Direct Formula Integration */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                1-Step Live Formula Integration (Zero Script Setup)
              </h4>
              <p className="text-xs text-slate-300">
                Paste these formulas directly into cell <strong>A1</strong> of your Google Sheet or Excel Web Query:
              </p>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="truncate pr-2 text-amber-300">{liveFormula}</span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(liveFormula, setCopiedLiveFormula)}
                    className="text-slate-400 hover:text-white shrink-0"
                  >
                    {copiedLiveFormula ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="truncate pr-2 text-indigo-300">{initialFormula}</span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(initialFormula, setCopiedInitialFormula)}
                    className="text-slate-400 hover:text-white shrink-0"
                  >
                    {copiedInitialFormula ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Google Apps Script Code */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="reg-apps-script-code" className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                  Apps Script Template (Extensions &gt; Apps Script)
                </label>
                <button
                  type="button"
                  onClick={() => copyToClipboard(scriptTemplate, setCopiedScript)}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedScript ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedScript ? "Copied Script!" : "Copy Full Script"}</span>
                </button>
              </div>
              <textarea
                id="reg-apps-script-code"
                readOnly
                value={scriptTemplate}
                rows={8}
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-slate-400 focus:outline-none select-all"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
