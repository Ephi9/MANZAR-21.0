import { getPaymentsAdmin } from "@/features/admin/service";
import { format } from "date-fns";
import { CreditCard, CheckCircle2, Clock, XCircle, IndianRupee } from "lucide-react";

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
      return <span className="px-2.5 py-1 text-xs font-medium rounded-full border bg-emerald-500/10 text-emerald-400 border-emerald-500/20">Succeeded</span>;
    }
    if (s === 'PENDING' || s === 'CREATED') {
      return <span className="px-2.5 py-1 text-xs font-medium rounded-full border bg-amber-500/10 text-amber-400 border-amber-500/20">Pending</span>;
    }
    return <span className="px-2.5 py-1 text-xs font-medium rounded-full border bg-rose-500/10 text-rose-400 border-rose-500/20">Failed</span>;
  };

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Payments</h1>
        <p className="text-slate-400">View and manage transaction records.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10">
            <IndianRupee className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Total Revenue</p>
            <p className="text-2xl font-bold text-white">₹{totalRevenue.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10">
            <CheckCircle2 className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Successful</p>
            <p className="text-2xl font-bold text-white">{successful}</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
          <div className="p-3 rounded-xl bg-amber-500/10">
            <Clock className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Pending</p>
            <p className="text-2xl font-bold text-white">{pending}</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
          <div className="p-3 rounded-xl bg-rose-500/10">
            <XCircle className="w-6 h-6 text-rose-400" />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Failed</p>
            <p className="text-2xl font-bold text-white">{failed}</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-slate-400" /> Transaction History
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-medium">Transaction ID</th>
                <th className="px-6 py-4 font-medium">User</th>
                <th className="px-6 py-4 font-medium">Event</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium text-right">Status</th>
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
                      <div className="font-mono text-xs text-slate-300 bg-slate-950 px-2 py-1 rounded inline-block border border-slate-800">
                        {payment.providerPaymentId || payment.id}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{payment.user?.name || 'Unknown'}</div>
                      <div className="text-xs text-slate-500">{payment.user?.email || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-300">
                      {payment.registration?.event?.title || 'Unknown Event'}
                    </td>
                    <td className="px-6 py-4 font-medium text-white">
                      ₹{Number(payment.amount || 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                      {payment.createdAt ? format(new Date(payment.createdAt), 'MMM dd, yyyy HH:mm') : 'N/A'}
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
