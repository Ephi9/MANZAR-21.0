import { getPaymentsAdmin } from "@/features/admin/service";
import { format } from "date-fns";
import { CreditCard, CheckCircle2, Clock, XCircle, IndianRupee, Sparkles } from "lucide-react";

export default async function PaymentsPage() {
  const rawPayments = await getPaymentsAdmin().catch(() => []);

  // Compute stats
  let totalRevenue = 0;
  let successful = 0;
  let pending = 0;
  let failed = 0;

  rawPayments.forEach((p: any) => {
    if (p.status === 'SUCCEEDED') {
      successful++;
      totalRevenue += Number(p.amount || 0);
    } else if (p.status === 'PENDING' || p.status === 'CREATED') {
      pending++;
    } else {
      failed++;
    }
  });

  const getStatusBadge = (status: string) => {
    const s = status.toUpperCase();
    if (s === 'SUCCEEDED' || s === 'SUCCESS') {
      return (
        <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full border bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
          Succeeded
        </span>
      );
    }
    if (s === 'PENDING' || s === 'CREATED') {
      return (
        <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full border bg-amber-500/10 text-amber-400 border-amber-500/20">
          Pending
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full border bg-rose-500/10 text-rose-400 border-rose-500/20">
        Failed
      </span>
    );
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800/80 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Financials & Payments</h1>
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              MANZAR 21.0
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time audit log of delegate pass orders, payment gateway status, and collected festival revenue.
          </p>
        </div>

        <div className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2 text-xs font-mono">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-400">Total Inflow:</span>
          <span className="text-emerald-400 font-bold text-sm">₹{totalRevenue.toLocaleString()}</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5">
        <div className="bg-slate-900/70 border border-slate-800/80 p-5 rounded-2xl flex items-start justify-between gap-4">
          <div>
            <p className="text-slate-400 text-xs font-medium mb-1">Total Revenue</p>
            <p className="text-2xl font-extrabold text-white tracking-tight">₹{totalRevenue.toLocaleString()}</p>
            <p className="text-[11px] text-slate-500 mt-1">Verified transactions</p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <IndianRupee className="w-5 h-5 text-emerald-400" />
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-800/80 p-5 rounded-2xl flex items-start justify-between gap-4">
          <div>
            <p className="text-slate-400 text-xs font-medium mb-1">Successful</p>
            <p className="text-2xl font-extrabold text-white tracking-tight">{successful}</p>
            <p className="text-[11px] text-slate-500 mt-1">Completed orders</p>
          </div>
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
            <CheckCircle2 className="w-5 h-5 text-indigo-400" />
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-800/80 p-5 rounded-2xl flex items-start justify-between gap-4">
          <div>
            <p className="text-slate-400 text-xs font-medium mb-1">Pending Orders</p>
            <p className="text-2xl font-extrabold text-white tracking-tight">{pending}</p>
            <p className="text-[11px] text-slate-500 mt-1">Awaiting checkout</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <Clock className="w-5 h-5 text-amber-400" />
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-800/80 p-5 rounded-2xl flex items-start justify-between gap-4">
          <div>
            <p className="text-slate-400 text-xs font-medium mb-1">Failed / Dropped</p>
            <p className="text-2xl font-extrabold text-white tracking-tight">{failed}</p>
            <p className="text-[11px] text-slate-500 mt-1">Declined or timed out</p>
          </div>
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
            <XCircle className="w-5 h-5 text-rose-400" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl shadow-black/20 flex flex-col">
        <div className="p-5 border-b border-slate-800/80 flex justify-between items-center bg-slate-950/40">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-slate-400" /> Transaction Audit Trail
          </h2>
          <span className="text-xs text-slate-400 font-mono">
            {rawPayments.length} Total Transactions
          </span>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800/60 uppercase font-mono">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Transaction ID</th>
                <th className="px-6 py-3.5 font-semibold">Attendee Delegate</th>
                <th className="px-6 py-3.5 font-semibold">Festival Event</th>
                <th className="px-6 py-3.5 font-semibold">Amount</th>
                <th className="px-6 py-3.5 font-semibold">Timestamp</th>
                <th className="px-6 py-3.5 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300">
              {rawPayments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    No payment records found.
                  </td>
                </tr>
              ) : (
                rawPayments.map((payment: any) => (
                  <tr key={payment.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-mono text-xs text-slate-300 bg-slate-950 px-2.5 py-1 rounded-md inline-block border border-slate-800">
                        {payment.providerPaymentId || payment.id}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-white">{payment.user?.name || 'Student Delegate'}</div>
                      <div className="text-[11px] text-slate-500">{payment.user?.email || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">
                      {payment.registration?.event?.title || 'Festival Registration'}
                    </td>
                    <td className="px-6 py-4 font-mono font-bold text-white text-sm">
                      ₹{Number(payment.amount || 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-slate-400 font-mono whitespace-nowrap text-[11px]">
                      {payment.createdAt ? format(new Date(payment.createdAt), 'MMM dd, yyyy • HH:mm') : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {getStatusBadge(payment.status)}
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
