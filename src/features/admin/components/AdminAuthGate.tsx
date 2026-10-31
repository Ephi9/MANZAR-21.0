'use client';

import React, { useState } from 'react';
import { useAction } from 'next-safe-action/hooks';
import { adminLoginAction } from '@/features/admin/actions';
import { ShieldCheck, Eye, EyeOff, ArrowRight, ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';

export function AdminAuthGate() {
  const [uid, setUid] = useState('');
  const [pwd, setPwd] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [clientError, setClientError] = useState<string | null>(null);

  const { execute, isExecuting } = useAction(adminLoginAction, {
    onSuccess: (res) => {
      if (res.data?.success) {
        window.location.href = res.data.redirectPath || '/admin';
      } else {
        setClientError('Authentication failed. Please verify credentials.');
      }
    },
    onError: (err) => {
      setClientError(err.error?.serverError || 'Invalid UID or PWD. Access denied.');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setClientError(null);

    const cleanUid = uid.trim();
    if (!cleanUid || !pwd) {
      setClientError('Please enter both UID and PWD.');
      return;
    }

    execute({ uid: cleanUid, pwd });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-[#050608] text-white selection:bg-amber-400 selection:text-black relative overflow-hidden font-sans">
      {/* Background ambient glowing grids and spotlights */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />

      <div className="relative z-10 w-full max-w-[420px] rounded-2xl border border-white/10 bg-zinc-950/80 backdrop-blur-xl p-6 sm:p-8 shadow-2xl shadow-black/80 space-y-6">
        {/* Header Badge & Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] font-mono uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Restricted Access • Admin Portal
          </div>
          
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading pt-1 text-white">
            MANZAR <span className="text-amber-400">21.0</span>
          </h1>
          <p className="text-xs text-zinc-400 font-mono">
            Control Center &amp; Secretariat Administration
          </p>
        </div>

        {/* Error Alert */}
        {clientError && (
          <div
            role="alert"
            className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono animate-fadeIn"
          >
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{clientError}</span>
          </div>
        )}

        {/* UID & PWD Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* UID Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="admin-uid"
              className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-300"
            >
              UID
            </label>
            <div className="relative rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-sm transition-all focus-within:border-amber-400/80 focus-within:bg-amber-500/[0.06] focus-within:ring-1 focus-within:ring-amber-400/30">
              <input
                id="admin-uid"
                name="uid"
                type="text"
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                placeholder="admin@manzar21"
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck="false"
                required
                className="w-full bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none font-mono"
              />
            </div>
          </div>

          {/* PWD Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="admin-pwd"
              className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-300"
            >
              PWD
            </label>
            <div className="relative rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-sm transition-all focus-within:border-amber-400/80 focus-within:bg-amber-500/[0.06] focus-within:ring-1 focus-within:ring-amber-400/30">
              <input
                id="admin-pwd"
                name="pwd"
                type={showPwd ? 'text' : 'password'}
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                placeholder="••••••••••••"
                autoComplete="current-password"
                required
                className="w-full bg-transparent px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-zinc-600 focus:outline-none font-mono tracking-wider"
              />
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                aria-label={showPwd ? 'Hide password' : 'Show password'}
              >
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isExecuting}
            className="w-full mt-2 py-3 px-4 rounded-xl font-bold font-mono text-xs uppercase tracking-wider text-black bg-amber-400 hover:bg-amber-300 active:scale-[0.98] transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isExecuting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-black" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Access Admin Console</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Return to website */}
        <div className="pt-2 text-center border-t border-white/[0.06]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors font-mono"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Festival Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminAuthGate;
