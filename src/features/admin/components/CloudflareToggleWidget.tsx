'use client';

import { useState } from 'react';
import { useAction } from 'next-safe-action/hooks';
import { setCloudflareErrorModeAction } from '@/features/admin/actions';
import { ShieldAlert, ShieldCheck, Loader2, CloudLightning } from 'lucide-react';

interface CloudflareToggleProps {
  /** Current state read from DB on the server */
  initialEnabled: boolean;
}

export function CloudflareToggleWidget({ initialEnabled }: CloudflareToggleProps) {
  const [enabled, setEnabled] = useState(initialEnabled);

  const { execute, isExecuting } = useAction(setCloudflareErrorModeAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        setEnabled(data.data.enabled);
      }
    },
    onError: () => {
      // revert optimistic update handled by not flipping state until success
    },
  });

  const toggle = () => {
    execute({ enabled: !enabled });
  };

  return (
    <div className={`relative overflow-hidden rounded-xl border transition-all duration-300 ${
      enabled
        ? 'border-red-500/40 bg-red-950/20'
        : 'border-slate-800/80 bg-[#0C0F17]'
    }`}>
      {/* Animated danger stripe when active */}
      {enabled && (
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-pulse" />
      )}

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg border ${
              enabled
                ? 'bg-red-500/10 border-red-500/30 text-red-400'
                : 'bg-slate-800/60 border-slate-700/50 text-slate-400'
            }`}>
              <CloudLightning size={16} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Cloudflare Error Screen</p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Show a fake CF 522 error to all public visitors
              </p>
            </div>
          </div>

          {/* Toggle switch */}
          <button
            type="button"
            onClick={toggle}
            disabled={isExecuting}
            aria-label={enabled ? 'Disable Cloudflare error screen' : 'Enable Cloudflare error screen'}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-60 ${
              enabled ? 'bg-red-500' : 'bg-slate-700'
            }`}
          >
            <span
              className={`inline-flex items-center justify-center h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${
                enabled ? 'translate-x-5.5' : 'translate-x-0.5'
              }`}
            >
              {isExecuting && <Loader2 size={10} className="animate-spin text-slate-400" />}
            </span>
          </button>
        </div>

        {/* Status bar */}
        <div className={`mt-4 flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono ${
          enabled
            ? 'bg-red-500/10 border border-red-500/20 text-red-300'
            : 'bg-slate-900/60 border border-slate-800/70 text-slate-500'
        }`}>
          {enabled ? (
            <>
              <ShieldAlert size={12} className="text-red-400 shrink-0 animate-pulse" />
              <span>
                <strong>ACTIVE</strong> — public visitors see error 522.{' '}
                <span className="text-red-400/70">Admin panel unaffected.</span>
              </span>
            </>
          ) : (
            <>
              <ShieldCheck size={12} className="text-emerald-400 shrink-0" />
              <span>Disabled — site is accessible normally.</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

