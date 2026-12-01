import { getPaymentsAdmin } from "@/features/admin/service";
import { format } from "date-fns";
import Link from "next/link";
import { CreditCard, CheckCircle2, Clock, XCircle, IndianRupee, ShoppingBag } from "lucide-react";
import { ManualPaymentReview } from '@/features/payments/components/ManualPaymentReview';
import { MANUAL_UPI_PROVIDER, readPaymentMetadata } from '@/features/payments/manual-policy';

export default async function PaymentsPage() {
  const rawPayments = await getPaymentsAdmin().catch(() => []);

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
        <span className="px-2 py-0.5 text-[10px] font-mono font-medium rounded border bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
          Succeeded
        </span>
      );
    }
    if (s === 'PENDING' || s === 'CREATED') {
      return (
        <span className="px-2 py-0.5 text-[10px] font-mono font-medium rounded border bg-amber-500/10 text-amber-400 border-amber-500/20">
          Pending
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 text-[10px] font-mono font-medium rounded border bg-rose-500/10 text-rose-400 border-rose-500/20">
        Failed
      </span>
    );
  };

  const kpis = [
    { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, subtext: "Completed transactions", icon: IndianRupee },
    { label: "Successful", value: successful, subtext: "Paid pass orders", icon: CheckCircle2 },
    { label: "Pending", value: pending, subtext: "Awaiting confirmation", icon: Clock },
    { label: "Failed", value: failed, subtext: "Declined or expired", icon: XCircle },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-white">Payments</h1>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60 font-medium">
              {rawPayments.length}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            UPI proof review, historical transactions, and festival revenues.
          </p>
        </div>
      </div>

      {/* Switcher Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <Link
          href="/admin/payments"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-white border border-slate-700"
        >
          <CreditCard className="w-3.5 h-3.5 text-blue-400" />
          <span>Ticket Payments</span>
        </Link>
        <Link
          href="/admin/merch"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors border border-transparent"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-orange-400" />
          <span>Merchandise Orders & Proofs</span>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-[#0C0F17] border border-slate-800/80 p-4 rounded-xl flex items-start justify-between gap-3"
            >
              <div>
                <p className="text-xs font-medium text-slate-400">{kpi.label}</p>
                <p className="text-xl font-bold text-white tracking-tight mt-1 font-mono">
                  {kpi.value}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{kpi.subtext}</p>
              </div>
              <div className="p-2 rounded-lg bg-slate-800/60 text-slate-400 border border-slate-700/50">
                <Icon size={15} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Transactions Table */}
      <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl overflow-hidden shadow-xs flex flex-col">
        <div className="p-4 border-b border-slate-800/80 flex justify-between items-center bg-slate-900/40">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Transaction History
          </h2>
          <span className="text-[11px] font-mono text-slate-500">
            {rawPayments.length} Records
          </span>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-950/60 text-slate-500 border-b border-slate-800/80 uppercase font-mono text-[10px]">
              <tr>
                <th className="px-4 py-2.5 font-medium">Transaction ID</th>
                <th className="px-4 py-2.5 font-medium">Attendee</th>
                <th className="px-4 py-2.5 font-medium">Event</th>
                <th className="px-4 py-2.5 font-medium">Amount</th>
                <th className="px-4 py-2.5 font-medium">Date</th>
                <th className="px-4 py-2.5 font-medium text-right">Status / Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {rawPayments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                    No transactions recorded.
                  </td>
                </tr>
              ) : (
                rawPayments.map((payment: any) => (
                  <tr key={payment.id} className="hover:bg-slate-800/20 transition-colors">
                    <td className="px-4 py-3">
                      <span className="font-mono text-[11px] text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        {payment.providerPaymentId || payment.id}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-white">{payment.user?.name || "Student"}</div>
                      <div className="text-[10px] text-slate-500">{payment.user?.email || "N/A"}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-300 font-medium truncate max-w-[180px]">
                      {payment.registration?.event?.title || "Festival Pass"}
                    </td>
                    <td className="px-4 py-3 font-mono font-medium text-white">
                      ₹{Number(payment.amount || 0).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-slate-500 font-mono whitespace-nowrap text-[11px]">
                      {payment.createdAt ? format(new Date(payment.createdAt), "dd MMM yyyy, HH:mm") : "N/A"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {getStatusBadge(payment.status)}
                      {payment.provider === MANUAL_UPI_PROVIDER && Boolean(readPaymentMetadata(payment.metadata).proofUrl) && <div className="mt-3 space-y-2 text-left">
                        <p className="font-mono">UTR: {String(readPaymentMetadata(payment.metadata).transactionRef || 'Not provided')}</p>
                        <a href={`/api/admin/payments/${payment.id}/proof`} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">View payment proof</a>
                        {payment.status === 'PENDING' && <ManualPaymentReview paymentId={payment.id} />}
                      </div>}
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
