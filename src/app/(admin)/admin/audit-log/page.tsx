import { getAuditLogsAdmin } from "@/features/admin/service";
import { format } from "date-fns";
import { History, Activity, Database, MonitorPlay } from "lucide-react";

export default async function AuditLogPage() {
  const rawLogs = await getAuditLogsAdmin().catch(() => []);

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Audit Logs</h1>
        <p className="text-slate-400">Track system events and user actions.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <History className="w-5 h-5 text-slate-400" /> System Activity
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-medium">Timestamp</th>
                <th className="px-6 py-4 font-medium">Actor</th>
                <th className="px-6 py-4 font-medium">Action</th>
                <th className="px-6 py-4 font-medium">Target Entity</th>
                <th className="px-6 py-4 font-medium">IP & Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300">
              {rawLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Activity className="w-8 h-8 text-slate-700" />
                      <p>No audit logs available.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                rawLogs.map((log: any) => (
                  <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-slate-400">
                      {log.createdAt ? format(new Date(log.createdAt), 'MMM dd, yyyy HH:mm:ss') : 'N/A'}
                    </td>
                    <td className="px-6 py-4">
                      {log.user ? (
                        <div>
                          <div className="font-medium text-white">{log.user.name || 'Unknown'}</div>
                          <div className="text-xs text-slate-500">{log.user.email}</div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-blue-400 font-medium">
                          <MonitorPlay className="w-4 h-4" /> System
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-slate-950 border border-slate-700 rounded text-xs font-mono text-emerald-400">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-slate-500" />
                        <div>
                          <div className="text-slate-300 font-medium">{log.entity}</div>
                          {log.entityId && (
                            <div className="text-xs text-slate-500 font-mono">ID: {log.entityId}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-slate-500 mb-1">{log.ipAddress || 'Unknown IP'}</div>
                      {(log.oldValues || log.newValues) && (
                        <details className="group">
                          <summary className="text-xs text-blue-400 cursor-pointer hover:text-blue-300 select-none">
                            View Changes
                          </summary>
                          <div className="mt-2 p-2 bg-slate-950 border border-slate-800 rounded text-xs font-mono overflow-x-auto max-w-sm">
                            {log.oldValues && (
                              <div className="mb-2">
                                <span className="text-rose-400 block mb-1">Old:</span>
                                <pre className="text-slate-400 m-0">{JSON.stringify(log.oldValues, null, 2)}</pre>
                              </div>
                            )}
                            {log.newValues && (
                              <div>
                                <span className="text-emerald-400 block mb-1">New:</span>
                                <pre className="text-slate-400 m-0">{JSON.stringify(log.newValues, null, 2)}</pre>
                              </div>
                            )}
                          </div>
                        </details>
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
