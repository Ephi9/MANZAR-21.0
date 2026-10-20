'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { lookupRegistrationByKeyAction } from '@/features/registration/guest-action';

export default function VerifyPortalPage() {
  const [keyInput, setKeyInput] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = keyInput.trim().toUpperCase();
    if (!clean) {
      setErrorMessage('Please enter your User Key or Verification Code.');
      return;
    }

    setIsSearching(true);
    setErrorMessage(null);
    setSearchResult(null);

    try {
      const res = await lookupRegistrationByKeyAction(clean);
      if (res.success && res.data) {
        setSearchResult(res.data);
      } else {
        setErrorMessage(res.error || 'Verification code not found. Please verify and try again.');
      }
    } catch {
      setErrorMessage('Verification lookup failed. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleCopy = (text: string) => {
    void navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-24 px-4 sm:px-6 md:px-12 relative overflow-hidden flex flex-col items-center">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[500px] bg-indigo-600/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[400px] bg-amber-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-2xl w-full mx-auto relative z-10 space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-medium text-amber-300 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>MANZAR 21.0 Official Credential Verification</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
            Verify Registration
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-lg mx-auto">
            Enter your unique User Key or verification code below to verify your confirmed status for MANZAR 21.0.
          </p>
        </div>

        {/* Verification Input Box */}
        <form
          onSubmit={handleVerify}
          className="p-3 sm:p-4 rounded-2xl bg-zinc-950/80 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value.toUpperCase())}
              placeholder="e.g. MNZ21-839201"
              className="w-full pl-10 pr-4 py-3 bg-zinc-900/90 border border-zinc-800 rounded-xl text-white font-mono text-sm uppercase placeholder:normal-case placeholder:text-zinc-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={isSearching}
            className="px-6 py-3 bg-gradient-to-r from-amber-400 via-amber-500 to-indigo-600 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.3)] disabled:opacity-50"
          >
            {isSearching ? (
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>Verifying...</span>
              </span>
            ) : (
              <>
                <span>Verify Code</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Error Notice */}
        {errorMessage && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/25 text-red-200 text-xs sm:text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-300">Verification Notice</p>
              <p className="mt-0.5 text-zinc-400">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Verified Result Card */}
        {searchResult && (
          <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950/90 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none" />

            {/* Header Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.35)]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Official Attendee</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                    {searchResult.name}
                  </h3>
                </div>
              </div>

              {/* Status Pill */}
              <div className="self-start sm:self-auto">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {searchResult.status}
                </span>
              </div>
            </div>

            {/* User Key Display Box */}
            <div className="p-4 rounded-2xl bg-zinc-900/90 border border-white/10 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block">
                  Official Verification Key
                </span>
                <span className="text-xl sm:text-2xl font-mono font-black text-amber-300 tracking-wider">
                  {searchResult.userKey}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(searchResult.userKey)}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-mono font-bold text-white transition-all flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Key-Value Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
                <span className="text-zinc-500 block">Category:</span>
                <span className="text-amber-400 font-bold text-sm mt-0.5 block">
                  {searchResult.category}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
                <span className="text-zinc-500 block">Gate Pass Status:</span>
                <span className="text-white font-bold text-sm mt-0.5 block flex items-center gap-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      searchResult.checkInStatus === 'CHECKED_IN' ? 'bg-amber-400' : 'bg-emerald-400'
                    }`}
                  />
                  <span>
                    {searchResult.checkInStatus === 'CHECKED_IN' ? 'Checked In' : 'Valid for Entry'}
                  </span>
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
                <span className="text-zinc-500 block">Registered Email:</span>
                <span className="text-white font-bold mt-0.5 block">{searchResult.maskedEmail}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
                <span className="text-zinc-500 block">Phone:</span>
                <span className="text-white font-bold mt-0.5 block">{searchResult.phone}</span>
              </div>
            </div>

            {/* Gate Pass Link Action */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/verify/${searchResult.userKey}`}
                className="flex-1 py-3 px-5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>View Full Gate Pass & Scannable QR</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Back Link */}
        <div className="text-center pt-4">
          <Link
            href="/"
            className="text-xs font-mono text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <span>Back to MANZAR 21.0 Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
