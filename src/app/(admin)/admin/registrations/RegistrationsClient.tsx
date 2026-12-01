"use client";

import { useState, useMemo, useEffect } from "react";
import { format } from "date-fns";
import Link from "next/link";
import {
  Search,
  FileSpreadsheet,
  RefreshCw,
  Copy,
  Check,
  Settings2,
  ExternalLink,
  X,
  Plus,
  Trash2,
  Eye,
  UserPlus,
  Ticket,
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
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [eventFilter, setEventFilter] = useState("ALL");
  const [isExporting, setIsExporting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);

  // New Registration Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [createForm, setCreateForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    status: "CONFIRMED",
  });

  // Attendee Details Modal State
  const [selectedReg, setSelectedReg] = useState<Registration | null>(null);

  // Webhook settings modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [webhookUrlInput, setWebhookUrlInput] = useState("");
  const [scriptTemplate, setScriptTemplate] = useState("");
  const [copiedLiveFormula, setCopiedLiveFormula] = useState(false);

  useEffect(() => {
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
        if (selectedReg && selectedReg.id === id) {
          setSelectedReg({ ...selectedReg, status: newStatus });
        }
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteRegistration = async (id: string, name: string) => {
    const pin = window.prompt(`Enter Admin PIN to cancel registration for "${name}". Participant and payment history will be retained:`);
    if (!pin) return;
    if (pin.trim() !== '2126') {
      alert('Access Denied: Incorrect Admin PIN.');
      return;
    }

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/registrations/${id}?pin=${encodeURIComponent(pin.trim())}`, {
        method: "DELETE",
        headers: {
          "x-admin-pin": pin.trim(),
        },
      });
      if (res.ok) {
        const result = await res.json();
        setRegistrations((prev) => prev.map((r) => r.id === id ? { ...r, ...result.data } : r));
        if (selectedReg?.id === id) {
          setSelectedReg(null);
        }
      } else {
        const data = await res.json().catch(() => null);
        alert(data?.error || "Failed to cancel registration.");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Error cancelling registration.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createForm.name || !createForm.email) {
      alert("Please provide attendee name and email.");
      return;
    }

    setIsCreating(true);
    try {
      const res = await fetch("/api/admin/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createForm),
      });

      const json = await res.json();
      if (res.ok && json.data) {
        const newReg: Registration = {
          id: json.data.id,
          status: json.data.status,
          createdAt: json.data.createdAt,
          ticket: json.data.ticket || null,
          user: json.data.user,
          event: json.data.event,
        };
        setRegistrations((prev) => [newReg, ...prev]);
        setIsCreateModalOpen(false);
        setCreateForm({
          name: "",
          email: "",
          phone: "",
          college: "",
          status: "CONFIRMED",
        });
      } else {
        alert(json.error || "Failed to create registration.");
      }
    } catch (err) {
      console.error("Create registration error:", err);
      alert("Error creating registration.");
    } finally {
      setIsCreating(false);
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
      alert("Error exporting registrations.");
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
        setSyncStatus(`Synced ${res.data.syncedCount} records to Google Sheets`);
        setTimeout(() => setSyncStatus(null), 3000);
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
      alert("Sheets webhook saved.");
      setIsModalOpen(false);
    } catch (err: any) {
      alert(`Failed to save webhook: ${err.message}`);
    }
  };

  const originUrl = typeof window !== "undefined" ? window.location.origin : "https://manzar21.me";
  const liveFormula = `=IMPORTDATA("${originUrl}/api/sheets/live?tab=live")`;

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
        return "bg-slate-800 text-slate-400 border-slate-700";
    }
  };

  return (
    <div className="space-y-5 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-white font-heading">Attendee Registrations</h1>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60 font-medium">
              {registrations.length}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Delegate passes, student credentials, and gate verification statuses.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black rounded-lg text-xs font-bold transition-all shadow-md shadow-orange-500/15 cursor-pointer"
          >
            <UserPlus size={13} />
            <span>+ Add Attendee</span>
          </button>

          <button
            onClick={handleExport}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white rounded-lg text-xs font-medium border border-slate-700/80 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <FileSpreadsheet size={13} className="text-slate-400" />
            <span>{isExporting ? "Exporting..." : "Export CSV"}</span>
          </button>

          <button
            onClick={handleManualSync}
            disabled={isSyncing}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white rounded-lg text-xs font-medium border border-slate-700/80 transition-colors disabled:opacity-50 cursor-pointer"
            title="Sync all to Google Sheets"
          >
            <RefreshCw size={12} className={isSyncing ? "animate-spin text-amber-400" : "text-slate-400"} />
            <span>Sheets Sync</span>
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors border border-slate-700/80 cursor-pointer"
            title="Integration Settings"
            aria-label="Settings"
          >
            <Settings2 size={14} />
          </button>
        </div>
      </div>

      {syncStatus && (
        <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono flex items-center gap-2">
          <Check size={14} className="text-emerald-400 shrink-0" />
          <span>{syncStatus}</span>
        </div>
      )}

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search by name, email, college, pass code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#0C0F17] border border-slate-800 rounded-lg text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-600"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter registrations by status"
            className="px-2.5 py-1.5 bg-[#0C0F17] border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-slate-600"
          >
            <option value="ALL">All Statuses ({registrations.length})</option>
            <option value="CONFIRMED">Confirmed ({stats.confirmed})</option>
            <option value="PENDING">Pending ({stats.pending})</option>
            <option value="CANCELLED">Cancelled ({stats.cancelled})</option>
          </select>

          <select
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
            aria-label="Filter registrations by event"
            className="px-2.5 py-1.5 bg-[#0C0F17] border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-slate-600 max-w-[180px]"
          >
            <option value="ALL">All Events</option>
            {uniqueEvents.map((evt) => (
              <option key={evt} value={evt}>
                {evt}
              </option>
            ))}
          </select>

          {(search || statusFilter !== "ALL" || eventFilter !== "ALL") && (
            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("ALL");
                setEventFilter("ALL");
              }}
              className="px-2 py-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-950/60 text-slate-500 border-b border-slate-800/80 uppercase font-mono text-[10px]">
              <tr>
                <th className="px-4 py-2.5 font-medium">Attendee</th>
                <th className="px-4 py-2.5 font-medium">College</th>
                <th className="px-4 py-2.5 font-medium">Event</th>
                <th className="px-4 py-2.5 font-medium">Date</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium text-right">Pass Code</th>
                <th className="px-4 py-2.5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    No registrations found.
                  </td>
                </tr>
              ) : (
                filteredData.map((reg) => (
                  <tr key={reg.id} className="hover:bg-slate-800/20 transition-colors">
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedReg(reg)}
                        className="font-medium text-white hover:text-amber-400 transition-colors text-left cursor-pointer"
                      >
                        {reg.user.name}
                      </button>
                      <div className="text-[10px] text-slate-500">{reg.user.email}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      <div className="truncate max-w-[160px]" title={reg.user.college}>
                        {reg.user.college || "ICT Mumbai"}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">{reg.user.phone}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-300 font-medium truncate max-w-[180px]">
                      {reg.event.title}
                    </td>
                    <td className="px-4 py-3 text-slate-500 whitespace-nowrap font-mono text-[11px]">
                      {format(new Date(reg.createdAt), "dd MMM yyyy")}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={reg.status}
                        disabled={updatingId === reg.id}
                        onChange={(e) => handleStatusChange(reg.id, e.target.value)}
                        aria-label={`Change registration status for ${reg.user.name}`}
                        className={`px-2 py-0.5 text-[10px] font-mono font-medium rounded border bg-slate-950 focus:outline-none cursor-pointer disabled:opacity-50 ${getStatusStyle(
                          reg.status
                        )}`}
                      >
                        <option value="CONFIRMED" className="bg-slate-900 text-emerald-400">CONFIRMED</option>
                        <option value="PENDING" className="bg-slate-900 text-amber-400">PENDING</option>
                        <option value="CANCELLED" className="bg-slate-900 text-rose-400">CANCELLED</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {reg.ticket ? (
                        <Link
                          href={`/verify/${reg.ticket.code}`}
                          target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded text-[11px] font-mono text-slate-300 hover:text-white transition-colors"
                          title="Verify gate pass"
                        >
                          <span>{reg.ticket.code}</span>
                          <ExternalLink size={10} className="text-slate-500" />
                        </Link>
                      ) : (
                        <span className="text-slate-600 font-mono">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedReg(reg)}
                          className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                          title="View attendee details"
                        >
                          <Eye size={13} />
                        </button>
                        <button
                          onClick={() => handleDeleteRegistration(reg.id, reg.user.name)}
                          disabled={deletingId === reg.id}
                          className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer disabled:opacity-50"
                          title="Cancel registration (keeps history)"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Registration Modal */}
      {isCreateModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
        >
          <div className="bg-[#0C0F17] border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <UserPlus size={16} className="text-amber-400" />
                <h3 className="text-sm font-bold text-white">Manual Delegate Registration</h3>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-slate-500 hover:text-slate-300 p-1 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-mono uppercase text-[10px]">
                  Full Name <span className="text-amber-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={createForm.name}
                  onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400/50"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-mono uppercase text-[10px]">
                  Email Address <span className="text-amber-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. rahul@example.com"
                  value={createForm.email}
                  onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400/50"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-mono uppercase text-[10px]">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={createForm.phone}
                  onChange={(e) => setCreateForm({ ...createForm, phone: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400/50"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-mono uppercase text-[10px]">
                  College / Institution
                </label>
                <input
                  type="text"
                  placeholder="e.g. ICT Mumbai or Visiting College"
                  value={createForm.college}
                  onChange={(e) => setCreateForm({ ...createForm, college: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400/50"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-mono uppercase text-[10px]">
                  Registration Status
                </label>
                <select
                  value={createForm.status}
                  onChange={(e) => setCreateForm({ ...createForm, status: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400/50"
                >
                  <option value="CONFIRMED">CONFIRMED (Valid Pass)</option>
                  <option value="PENDING">PENDING</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black rounded-lg text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  {isCreating ? "Registering..." : "Create Delegate Pass"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Attendee Details Modal */}
      {selectedReg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
        >
          <div className="bg-[#0C0F17] border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Ticket size={16} className="text-amber-400" />
                <h3 className="text-sm font-bold text-white">Attendee Credentials &amp; Pass</h3>
              </div>
              <button
                onClick={() => setSelectedReg(null)}
                className="text-slate-500 hover:text-slate-300 p-1 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                <div>
                  <span className="block text-[10px] font-mono text-slate-500 uppercase">Attendee Name</span>
                  <span className="font-bold text-white text-sm">{selectedReg.user.name}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-slate-500 uppercase">Status</span>
                  <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold ${getStatusStyle(selectedReg.status)}`}>
                    {selectedReg.status}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-slate-500 uppercase">Email</span>
                  <span className="text-slate-300 truncate block">{selectedReg.user.email}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-slate-500 uppercase">Phone</span>
                  <span className="text-slate-300">{selectedReg.user.phone || "N/A"}</span>
                </div>
                <div className="col-span-2">
                  <span className="block text-[10px] font-mono text-slate-500 uppercase">College / Institution</span>
                  <span className="text-slate-300">{selectedReg.user.college || "ICT Mumbai"}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2">
                <div>
                  <span className="block text-[10px] font-mono text-slate-500 uppercase">Event Title</span>
                  <span className="text-white font-medium">{selectedReg.event.title}</span>
                </div>
                {selectedReg.ticket && (
                  <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                    <div>
                      <span className="block text-[10px] font-mono text-slate-500 uppercase">Digital Pass Code</span>
                      <span className="font-mono text-amber-300 font-bold">{selectedReg.ticket.code}</span>
                    </div>
                    <Link
                      href={`/verify/${selectedReg.ticket.code}`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-mono"
                    >
                      <span>Gate Verification</span>
                      <ExternalLink size={11} />
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => handleDeleteRegistration(selectedReg.id, selectedReg.user.name)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-medium cursor-pointer"
              >
                <Trash2 size={13} />
                <span>Cancel Registration</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedReg(null)}
                className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Integration Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
        >
          <div className="bg-[#0C0F17] border border-slate-800 rounded-xl max-w-lg w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-semibold text-white">Google Sheets Sync</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-500 hover:text-slate-300 p-1 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Live Import Formula</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={liveFormula}
                    className="flex-1 px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-300 font-mono text-[11px]"
                  />
                  <button
                    onClick={() => copyToClipboard(liveFormula, setCopiedLiveFormula)}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs cursor-pointer"
                  >
                    {copiedLiveFormula ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Webhook URL</label>
                <input
                  type="url"
                  value={webhookUrlInput}
                  onChange={(e) => setWebhookUrlInput(e.target.value)}
                  placeholder="https://script.google.com/macros/s/..."
                  className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-white text-xs focus:outline-none focus:border-slate-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-3 py-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleSaveWebhook}
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium cursor-pointer"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
