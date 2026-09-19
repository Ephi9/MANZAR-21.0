import { getAuditLogsAdmin } from "@/features/admin/service";

export default async function AdminAuditLogPage() {
  const logs = await getAuditLogsAdmin();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Audit Log</h1>
          <p className="text-slate-400">Security and activity trail for administrative actions.</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-950 text-slate-400">
            <tr>
              <th className="px-6 py-4 font-medium">Timestamp</th>
              <th className="px-6 py-4 font-medium">Actor</th>
              <th className="px-6 py-4 font-medium">Action</th>
              <th className="px-6 py-4 font-medium">Entity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {logs.map((log: any) => (
              <tr key={log.id} className="hover:bg-slate-800/50">
                <td className="px-6 py-4 text-slate-400">{new Date(log.createdAt).toLocaleString()}</td>
                <td className="px-6 py-4 text-white font-medium">{log.userId}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-slate-800 text-slate-300 font-mono text-xs">
                    {log.action}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-300 font-mono text-xs">{log.entityType} ({log.entityId})</td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                  No audit logs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
