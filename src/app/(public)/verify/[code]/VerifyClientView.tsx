'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ScanLine,
  Loader2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { checkInTicketAction } from '@/features/registration/guest-action';

export interface VerifyClientViewProps {
  initialStatus: 'VALID' | 'ALREADY_CHECKED_IN' | 'INVALID';
  cleanCode: string;
  checkedInTime?: string;
  attendee?: {
    name: string;
    college: string;
    phone: string | null;
  } | null;
  event?: {
    title: string;
  } | null;
}

export function VerifyClientView({
  initialStatus,
  cleanCode,
  checkedInTime: initialCheckedInTime = '',
  attendee,
  event,
}: VerifyClientViewProps) {
  const [status, setStatus] = useState<'VALID' | 'JUST_CHECKED_IN' | 'ALREADY_CHECKED_IN' | 'INVALID'>(
    initialStatus
  );
  const [checkedInTime, setCheckedInTime] = useState(initialCheckedInTime);
  const [errorMsg, setErrorMsg] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleConfirmAdmission = () => {
    if (isPending || status !== 'VALID') return;
    setErrorMsg('');

    startTransition(async () => {
      try {
        const res = await checkInTicketAction(cleanCode);
        if (res.status === 'SUCCESS') {
          setStatus('JUST_CHECKED_IN');
          setCheckedInTime(res.ticket?.checkedInAt || new Date().toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
          }));
        } else if (res.status === 'ALREADY_CHECKED_IN') {
          setStatus('ALREADY_CHECKED_IN');
          setCheckedInTime(res.ticket?.checkedInAt || 'Earlier today');
        } else {
          setErrorMsg(res.message || 'Failed to verify ticket.');
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'An unexpected error occurred during admission.';
        setErrorMsg(msg);
      }
    });
  };

  const glowBg =
    status === 'JUST_CHECKED_IN'
      ? 'bg-emerald-500/20'
      : status === 'VALID'
      ? 'bg-cyan-500/20'
      : status === 'ALREADY_CHECKED_IN'
      ? 'bg-amber-500/20'
      : 'bg-red-500/20';

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-4 sm:px-6 md:px-12 flex flex-col items-center justify-center selection:bg-emerald-500 selection:text-black">
      {/* Background glow depending on status */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className={`absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[500px] blur-[150px] rounded-full transition-colors duration-500 ${glowBg}`}
        />
      </div>

      <div className="w-full max-w-xl relative z-10 space-y-6">
        {/* Volunteer Gate Top Banner */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono tracking-widest text-slate-400 uppercase">
            <ScanLine className="w-3 h-3 text-amber-400" />
            <span>MANZAR 21.0 GATE ATTENDANCE SCANNER</span>
          </div>
        </div>

        {/* ===================== STATUS 1: VALID (PENDING CONFIRMATION) ===================== */}
        {status === 'VALID' && (
          <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/90 border border-cyan-500/50 backdrop-blur-2xl shadow-[0_0_80px_rgba(6,182,212,0.2)] space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center space-y-2">
              <div className="w-20 h-20 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 flex items-center justify-center mx-auto text-4xl shadow-[0_0_40px_rgba(6,182,212,0.4)]">
                <ShieldCheck className="w-10 h-10" />
              </div>

              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 inline-block mt-2">
                VERIFIED PASS • READY FOR ENTRY
              </span>

              <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">
                VALID TICKET PASS
              </h1>
              <p className="text-xs text-cyan-200/80">
                Ticket pass <strong className="font-mono text-white">{cleanCode}</strong> is verified and awaiting gate admission confirmation.
              </p>
            </div>

            {/* Attendee Info Card */}
            <div className="p-5 rounded-2xl bg-black/60 border border-cyan-500/30 space-y-3.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">Event</span>
                <span className="font-bold text-white text-right">{event?.title || 'MANZAR 21.0'}</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">Attendee</span>
                <span className="font-bold text-cyan-300 text-right text-base">{attendee?.name || 'Guest'}</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">College / Dept</span>
                <span className="font-semibold text-slate-200 text-right max-w-[280px] truncate">
                  {attendee?.college || 'General Registration'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">Phone</span>
                <span className="font-mono text-white text-right">{attendee?.phone ? `+91 ${attendee.phone}` : 'N/A'}</span>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-500/40 text-red-200 text-xs text-center font-medium">
                {errorMsg}
              </div>
            )}

            {/* Gate Operator Check-in Confirmation Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleConfirmAdmission}
                disabled={isPending}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 active:scale-[0.98] text-black font-black font-heading text-sm sm:text-base uppercase tracking-wider shadow-[0_0_40px_rgba(16,185,129,0.35)] transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>RECORDING ATTENDANCE...</span>
                  </>
                ) : (
                  <>
                    <UserCheck className="w-5 h-5" />
                    <span>CONFIRM ENTRY &amp; ADMIT ATTENDEE</span>
                  </>
                )}
              </button>
              <p className="text-[10px] text-slate-400 text-center mt-2 font-mono">
                Safe Mode: Ticket state is only modified upon explicit gate confirmation.
              </p>
            </div>
          </div>
        )}

        {/* ===================== STATUS 2: JUST CHECKED IN (NEWLY ADMITTED) ===================== */}
        {status === 'JUST_CHECKED_IN' && (
          <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/90 border border-emerald-500/50 backdrop-blur-2xl shadow-[0_0_80px_rgba(16,185,129,0.25)] space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center space-y-2">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 flex items-center justify-center mx-auto text-4xl shadow-[0_0_40px_rgba(16,185,129,0.5)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 inline-block mt-2">
                ATTENDANCE RECORDED &amp; CONFIRMED
              </span>

              <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">
                ENTRY GRANTED
              </h1>
              <p className="text-xs text-emerald-200/80">
                Ticket code <strong className="font-mono text-white">{cleanCode}</strong> is valid and checked in at {checkedInTime}.
              </p>
            </div>

            {/* Attendee Info Card */}
            <div className="p-5 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-3.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">Event</span>
                <span className="font-bold text-white text-right">{event?.title || 'MANZAR 21.0'}</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">Attendee</span>
                <span className="font-bold text-emerald-300 text-right text-base">{attendee?.name}</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">College / Dept</span>
                <span className="font-semibold text-slate-200 text-right max-w-[280px] truncate">
                  {attendee?.college}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">Phone</span>
                <span className="font-mono text-white text-right">{attendee?.phone ? `+91 ${attendee.phone}` : 'N/A'}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">Check-In Time</span>
                <span className="font-mono text-emerald-400 font-bold text-right">{checkedInTime}</span>
              </div>
            </div>
          </div>
        )}

        {/* ===================== STATUS 3: ALREADY CHECKED IN (DUPLICATE) ===================== */}
        {status === 'ALREADY_CHECKED_IN' && (
          <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/90 border border-amber-500/50 backdrop-blur-2xl shadow-[0_0_80px_rgba(245,158,11,0.25)] space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center space-y-2">
              <div className="w-20 h-20 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/50 flex items-center justify-center mx-auto text-4xl shadow-[0_0_40px_rgba(245,158,11,0.5)]">
                <AlertTriangle className="w-10 h-10" />
              </div>

              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 inline-block mt-2">
                DUPLICATE PASS / ALREADY SCANNED
              </span>

              <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">
                PASS ALREADY USED
              </h1>
              <p className="text-xs text-amber-200/80">
                This entry pass was already checked in earlier today at <strong className="font-mono text-white">{checkedInTime}</strong>.
              </p>
            </div>

            {/* Attendee Info Card */}
            <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 space-y-3.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">Event</span>
                <span className="font-bold text-white text-right">{event?.title || 'MANZAR 21.0'}</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">Registered Attendee</span>
                <span className="font-bold text-amber-300 text-right">{attendee?.name}</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">College / Dept</span>
                <span className="font-semibold text-slate-200 text-right max-w-[280px] truncate">
                  {attendee?.college}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-mono text-[11px] uppercase tracking-wider">Original Entry Time</span>
                <span className="font-mono text-amber-400 font-bold text-right">{checkedInTime}</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 text-center">
              ⚠️ Gate Security Note: Do not admit duplicate pass holders unless verified against student ID.
            </p>
          </div>
        )}

        {/* ===================== STATUS 4: INVALID ===================== */}
        {status === 'INVALID' && (
          <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/90 border border-red-500/50 backdrop-blur-2xl shadow-[0_0_80px_rgba(239,68,68,0.25)] space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center space-y-2">
              <div className="w-20 h-20 rounded-full bg-red-500/20 text-red-400 border border-red-500/50 flex items-center justify-center mx-auto text-4xl shadow-[0_0_40px_rgba(239,68,68,0.5)]">
                <XCircle className="w-10 h-10" />
              </div>

              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider bg-red-500/20 text-red-300 border border-red-500/40 inline-block mt-2">
                UNRECOGNIZED / INVALID CODE
              </span>

              <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">
                ENTRY DENIED
              </h1>
              <p className="text-xs text-red-200/80">
                No active registration record matches pass code <strong className="font-mono text-white">{cleanCode || 'UNKNOWN'}</strong>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-black/60 border border-red-500/30 text-xs text-slate-300 text-center">
              Please direct attendee to the MANZAR Help Desk or Student Welfare Office for manual verification.
            </div>
          </div>
        )}

        {/* Quick Action Navigation */}
        <div className="flex items-center justify-center gap-4 pt-2">
          <Link
            href="/events"
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
          >
            MANZAR Events
          </Link>
          <Link
            href="/awaaz"
            className="px-6 py-3 bg-emerald-950/80 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/40 font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
          >
            AWAAZ CSR Initiatives
          </Link>
        </div>
      </div>
    </div>
  );
}

