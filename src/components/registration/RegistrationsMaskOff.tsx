'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Lock,
  Sparkles,
  Calendar,
  Compass,
  ShoppingBag,
  ArrowLeft,
  Bell,
  CheckCircle2,
  ShieldAlert,
  Info,
} from 'lucide-react';

interface RegistrationsMaskOffProps {
  eventTitle?: string;
  isModal?: boolean;
  onClose?: () => void;
}

export function RegistrationsMaskOff({
  eventTitle,
  isModal = false,
  onClose,
}: RegistrationsMaskOffProps) {
  const [notifyEmail, setNotifyEmail] = React.useState('');
  const [isNotified, setIsNotified] = React.useState(false);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (notifyEmail.trim()) {
      setIsNotified(true);
      setTimeout(() => {
        setIsNotified(false);
        setNotifyEmail('');
      }, 4000);
    }
  };

  const containerContent = (
    <div className="relative z-10 w-full max-w-2xl mx-auto text-center space-y-6">
      {/* Top Pill: Status */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-mono tracking-wider shadow-[0_0_20px_rgba(245,158,11,0.15)]"
      >
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        <span className="font-bold">MASK OFF · GATES CURRENTLY PAUSED</span>
      </motion.div>

      {/* Main Theatrical Mask Off Hero Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 via-black to-zinc-950 p-6 sm:p-10 shadow-2xl backdrop-blur-2xl relative overflow-hidden"
      >
        {/* Ambient Top Glow */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-amber-500/15 via-orange-500/5 to-transparent pointer-events-none" />

        {/* Central Graphic / Icon */}
        <div className="relative mx-auto w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-amber-400/20 to-orange-500/10 border border-amber-400/40 flex items-center justify-center text-amber-300 shadow-[0_0_35px_rgba(245,158,11,0.25)] mb-6">
          <div className="text-4xl sm:text-5xl select-none">🎭</div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-black border border-amber-400/50 flex items-center justify-center text-amber-400 shadow-md">
            <Lock className="w-4 h-4" />
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
          Registrations are{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200">
            Masked Off
          </span>
        </h1>

        {eventTitle && (
          <p className="mt-2 text-xs sm:text-sm font-mono text-amber-300/90">
            Target Event: <span className="text-white font-bold">{eventTitle}</span>
          </p>
        )}

        <p className="mt-3 text-sm sm:text-base text-zinc-300 max-w-lg mx-auto leading-relaxed">
          There are currently <strong className="text-white font-semibold">no active registrations</strong> open for MANZAR 21.0. All gate passes, delegate submissions, and competition entries are temporarily paused.
        </p>

        {/* Status Infographic Pills */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left font-mono text-xs">
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur">
            <span className="text-zinc-500 block text-[10px] uppercase">Active Passes</span>
            <span className="text-amber-400 font-bold text-sm">0 Issued</span>
            <p className="text-[10px] text-zinc-400 mt-0.5">Gates closed</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur">
            <span className="text-zinc-500 block text-[10px] uppercase">Festival Edition</span>
            <span className="text-white font-bold text-sm">MANZAR 21.0</span>
            <p className="text-[10px] text-zinc-400 mt-0.5">ICT Mumbai</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur">
            <span className="text-zinc-500 block text-[10px] uppercase">Gate Status</span>
            <span className="text-emerald-400 font-bold text-sm">Opening Soon</span>
            <p className="text-[10px] text-zinc-400 mt-0.5">Stay tuned</p>
          </div>
        </div>

        {/* Notification Sign-up Box */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="inline-flex items-center gap-1.5 text-xs text-zinc-400 mb-3 font-mono">
            <Bell className="w-3.5 h-3.5 text-amber-400" />
            <span>Be first in line when the curtains draw:</span>
          </div>

          {isNotified ? (
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center justify-center gap-2 animate-fade-slide-in-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>You're on the list! We will notify you when gates unmask.</span>
            </div>
          ) : (
            <form onSubmit={handleNotifySubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                required
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                placeholder="Enter your email for priority alert..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400/60 font-sans"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold font-mono uppercase tracking-wider transition-colors shadow-md"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/events"
            onClick={onClose}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold uppercase tracking-wider border border-white/10 transition-colors"
          >
            <Compass className="w-4 h-4 text-amber-400" />
            <span>Explore Events</span>
          </Link>

          <Link
            href="/merch"
            onClick={onClose}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:scale-105 active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Shop Festival Merch</span>
          </Link>

          {!isModal && (
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white text-xs font-semibold uppercase tracking-wider border border-white/5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back Home</span>
            </Link>
          )}
        </div>
      </motion.div>
    </div>
  );

  if (isModal) {
    return (
      <div className="p-4 sm:p-6 w-full">
        {containerContent}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] pt-28 pb-20 px-4 sm:px-6 relative flex items-center justify-center selection:bg-amber-500 selection:text-black">
      {/* Background radial glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[550px] bg-gradient-to-b from-amber-500/10 via-orange-500/5 to-transparent blur-3xl opacity-80" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-600/5 blur-3xl rounded-full" />
      </div>

      {containerContent}
    </div>
  );
}

export default RegistrationsMaskOff;
