"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { checkInTicketAction } from "@/features/registration/guest-action";
import { CheckCircle2, AlertTriangle, XCircle, RefreshCw, ScanLine, Search, KeyRound } from "lucide-react";

const Scanner = dynamic(() => import('@yudiel/react-qr-scanner').then(mod => mod.Scanner), { ssr: false });

export default function AdminCheckInPage() {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [manualCode, setManualCode] = useState("");
  const [status, setStatus] = useState<"IDLE" | "LOADING" | "SUCCESS" | "INVALID" | "ALREADY_CHECKED_IN">("IDLE");
  const [ticketDetails, setTicketDetails] = useState<{
    code?: string;
    userName?: string;
    eventTitle?: string;
    college?: string;
    checkedInAt?: string;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const processVerification = async (codeToVerify: string) => {
    const trimmed = codeToVerify.trim();
    if (!trimmed || status === "LOADING") return;

    setScanResult(trimmed);
    setStatus("LOADING");
    setErrorMessage("");

    try {
      const res = await checkInTicketAction(trimmed);
      if (res.status === "SUCCESS") {
        setStatus("SUCCESS");
        setTicketDetails(res.ticket || null);
      } else if (res.status === "ALREADY_CHECKED_IN") {
        setStatus("ALREADY_CHECKED_IN");
        setTicketDetails(res.ticket || null);
      } else {
        setStatus("INVALID");
        setErrorMessage(res.message || "Unrecognized ticket code in database.");
      }
    } catch (err: any) {
      setStatus("INVALID");
      setErrorMessage(err.message || "Failed to process scan.");
    }
  };

  const handleScan = (result: any) => {
    if (result && result.length > 0) {
      const qrValue = result[0].rawValue;
      if (qrValue && qrValue !== scanResult && status !== "LOADING") {
        processVerification(qrValue);
      }
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualCode.trim()) {
      processVerification(manualCode);
    }
  };

  const handleReset = () => {
    setStatus("IDLE");
    setScanResult(null);
    setManualCode("");
    setTicketDetails(null);
    setErrorMessage("");
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-12">
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
          <ScanLine className="w-3.5 h-3.5" />
          MANZAR 21.0 Gate Control
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight font-heading">Live Gate Check-In</h1>
        <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-md mx-auto">
          Scan delegate QR passes or type ticket security tokens to authenticate attendance at ICT Mumbai venue gates.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
          <div className="text-xs font-semibold text-slate-300 font-mono flex items-center gap-2">
            <ScanLine className="w-4 h-4 text-emerald-400" />
            <span>Camera Optical Scanner</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase">Active</span>
          </div>
        </div>

        <div className="relative aspect-square sm:aspect-video bg-black flex items-center justify-center overflow-hidden">
          {typeof window !== 'undefined' ? (
            <div className="w-full h-full max-w-md mx-auto relative">
              <Scanner onScan={handleScan} />

              {/* Glowing Target Reticle */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-48 h-48 sm:w-64 sm:h-64 border-2 border-emerald-500/50 rounded-3xl relative">
                  <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-emerald-500 rounded-tl-xl"></div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-emerald-500 rounded-tr-xl"></div>
                  <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-emerald-500 rounded-bl-xl"></div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-emerald-500 rounded-br-xl"></div>
                  {/* Scanning line animation */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-emerald-500/80 shadow-[0_0_8px_2px_rgba(16,185,129,0.5)] animate-[scan_2s_ease-in-out_infinite]"></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-slate-500 font-mono text-sm">Loading camera...</div>
          )}
        </div>

        {/* Manual Code Fallback Entry */}
        <div className="p-4 bg-slate-950/80 border-t border-slate-800">
          <form onSubmit={handleManualSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <KeyRound className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
                placeholder="Type or paste pass token (e.g. MNZ21-XXXX)..."
                className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs font-mono placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <button
              type="submit"
              disabled={status === "LOADING" || !manualCode.trim()}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50 shrink-0"
            >
              Verify Code
            </button>
          </form>
        </div>

        {/* Status Feedback Card */}
        <div className="p-6 bg-slate-950/60 border-t border-slate-800">
          {status === "IDLE" && (
            <div className="text-center text-slate-400 py-3 text-xs">
              Ready to verify. Align attendee QR pass in the camera viewport above or type code.
            </div>
          )}

          {status === "LOADING" && (
            <div className="flex items-center justify-center gap-3 text-amber-400 py-4 font-mono text-xs">
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>Verifying ticket &amp; recording gate check-in...</span>
            </div>
          )}

          {status === "SUCCESS" && ticketDetails && (
            <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-xl p-5 flex items-start gap-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1 flex-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase">
                  Gate Verification Confirmed
                </span>
                <h3 className="text-lg font-bold text-white mt-1">{ticketDetails.userName}</h3>
                <p className="text-sm text-emerald-300 font-semibold">{ticketDetails.eventTitle}</p>
                <p className="text-xs text-slate-400">{ticketDetails.college}</p>
                <p className="text-xs text-emerald-400 font-mono pt-1">
                  Checked In At: {ticketDetails.checkedInAt} • Pass Token: {ticketDetails.code}
                </p>
              </div>
              <button
                onClick={handleReset}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold"
              >
                Scan Next
              </button>
            </div>
          )}

          {status === "ALREADY_CHECKED_IN" && ticketDetails && (
            <div className="bg-amber-500/10 border border-amber-500/40 rounded-xl p-5 flex items-start gap-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <div className="space-y-1 flex-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase">
                  Already Checked In / Duplicate
                </span>
                <h3 className="text-lg font-bold text-white mt-1">{ticketDetails.userName}</h3>
                <p className="text-sm text-amber-300">{ticketDetails.eventTitle}</p>
                <p className="text-xs text-slate-400">Originally Checked In At: {ticketDetails.checkedInAt}</p>
                <p className="text-xs text-amber-400/90 pt-1 font-mono">Pass Code: {ticketDetails.code}</p>
              </div>
              <button
                onClick={handleReset}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold"
              >
                Clear
              </button>
            </div>
          )}

          {status === "INVALID" && (
            <div className="bg-red-500/10 border border-red-500/40 rounded-xl p-5 flex items-start gap-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 border border-red-500/30">
                <XCircle className="w-7 h-7" />
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="text-base font-bold text-red-400">Invalid / Unrecognized Ticket</h3>
                <p className="text-xs text-slate-300">{errorMessage || "No matching ticket record found."}</p>
              </div>
              <button
                onClick={handleReset}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold"
              >
                Retry
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
