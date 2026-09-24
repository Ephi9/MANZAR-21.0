import React from 'react';
import { getCurrentUser } from '@/features/auth/dal';

export default async function ProfilePage() {
  const user = await getCurrentUser().catch(() => null);

  const displayName = user?.name || 'Festival Delegate';
  const displayEmail = user?.email || 'Registered via Guest Entry';
  const displayCollege = user?.college || 'Institute of Chemical Technology, Mumbai';
  const displayPhone = user?.phone || 'Verified during Entry';
  const displayRole = user?.role || 'STUDENT';
  const initials = displayName
    .split(' ')
    .map((w: string) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="max-w-2xl mx-auto space-y-8 px-4 py-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Delegate Profile</h1>
        <p className="text-slate-400 text-sm">Official festival identity and credential overview.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
        <div className="flex items-center gap-5 mb-8">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-xl sm:text-2xl font-black text-black shadow-lg shadow-amber-500/20">
            {initials || 'FD'}
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">{displayName}</h2>
            <p className="text-xs sm:text-sm text-amber-400 font-mono mt-0.5">{displayEmail}</p>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
              Role: {displayRole}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-800/80">
          <div>
            <label className="block text-xs uppercase font-mono tracking-wider text-slate-400 mb-1">
              College / Department
            </label>
            <p className="text-white font-medium text-sm">{displayCollege}</p>
          </div>
          <div>
            <label className="block text-xs uppercase font-mono tracking-wider text-slate-400 mb-1">
              Contact / Phone
            </label>
            <p className="text-white font-medium text-sm">{displayPhone}</p>
          </div>
          <div>
            <label className="block text-xs uppercase font-mono tracking-wider text-slate-400 mb-1">
              Festival Edition
            </label>
            <p className="text-white font-medium text-sm font-mono">MANZAR 21.0 (2026)</p>
          </div>
          <div>
            <label className="block text-xs uppercase font-mono tracking-wider text-slate-400 mb-1">
              Pass Status
            </label>
            <p className="text-emerald-400 font-medium text-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Active Delegate
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
