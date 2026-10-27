"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { checkInTicketAction } from "@/features/registration/guest-action";
import { CheckCircle2, AlertTriangle, XCircle, RefreshCw, KeyRound, ArrowRight } from "lucide-react";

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
        setErrorMessage(res.message || "Ticket code not recognized in database.");
      }
    } catch (err: any) {
      setStatus("INVALID");
      setErrorMessage(err.message || "Failed to process ticket verification.");
    }
  };

  const handleScan = (result: any) => {
    if (result && result.length > 0) {
      const qrValue = result[0].rawValue;
      if (qrValue && qrValue !== scanResult && status !== "LOADING") {
        void processVerification(qrValue);
      }
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualCode.trim()) {
      void processVerification(manualCode);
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
    <div className="space-y-5 max-w-2xl mx-auto pb-12">
      {/* Header */}
      <div className="border-b border-slate-800/80 pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-white">Gate Check-In</h1>
        <p className="text-xs text-slate-400 mt-1">
          Scan delegate QR passes or type security pass codes to verify admission.
        </p>
      </div>

      <div className="bg-[#0C0F17] border border-slate-800/80 rounded-xl overflow-hidden shadow-xs space-y-4 p-5">
        {/* Manual Code Input Bar */}
        <div>
          <label htmlFor="manual-token" className="block text-xs font-medium text-slate-400 mb-1.5">
            Ticket Pass Code
          </label>
          <form onSubmit={handleManualSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <KeyRound size={13} className="absolute left-3 top-2.5 text-slate-500" />
              <input
                id="manual-token"
                type="text"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
                placeholder="Enter pass code (e.g. MNZ21-XXXX)..."
                className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-600"
              />
            </div>
            <button
              type="submit"
              disabled={status === "LOADING" || !manualCode.trim()}
              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-colors disabled:opacity-50 shrink-0"
            >
              Verify
            </button>
          </form>
        </div>

        {/* Camera Viewport */}
        <div className="border border-slate-800 rounded-lg overflow-hidden bg-black relative aspect-video flex items-center justify-center">
          {typeof window !== 'undefined' ? (
            <div className="w-full h-full relative">
              <Scanner onScan={handleScan} />
              {/* Subtle Aim Frame */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-48 h-48 border border-white/20 rounded-xl relative">
                  <div className="absolute -top-0.5 -left-0.5 w-3 h-3 border-t-2 border-l-2 border-white rounded-tl-sm"></div>
                  <div className="absolute -top-0.5 -right-0.5 w-3 h-3 border-t-2 border-r-2 border-white rounded-tr-sm"></div>
                  <div className="absolute -bottom-0.5 -left-0.5 w-3 h-3 border-b-2 border-l-2 border-white rounded-bl-sm"></div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 border-b-2 border-r-2 border-white rounded-br-sm"></div>
                </div>
              </div>
            </div>
          ) : (
            <span className="text-xs text-slate-500 font-mono">Loading camera...</span>
          )}
        </div>

        {/* Status Feedback */}
        <div>
          {status === "IDLE" && (
            <p className="text-center text-slate-500 text-xs py-2">
              Ready to verify. Align attendee QR pass in the camera viewport.
            </p>
          )}

          {status === "LOADING" && (
            <div className="flex items-center justify-center gap-2 text-slate-400 py-3 text-xs">
              <RefreshCw size={13} className="animate-spin text-indigo-400" />
              <span>Verifying delegate pass...</span>
            </div>
          )}

          {status === "SUCCESS" && ticketDetails && (
            <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-emerald-300">Admission Verified</p>
                  <p className="text-sm font-bold text-white mt-0.5">{ticketDetails.userName}</p>
                  <p className="text-xs text-slate-300">{ticketDetails.eventTitle}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{ticketDetails.college}</p>
                  <p className="text-[10px] text-slate-500 font-mono mt-1">
                    Pass: {ticketDetails.code} • Time: {ticketDetails.checkedInAt}
                  </p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs"
              >
                Next
              </button>
            </div>
          )}

          {status === "ALREADY_CHECKED_IN" && ticketDetails && (
            <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertTriangle size={16} className="text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-amber-300">Already Checked In</p>
                  <p className="text-sm font-bold text-white mt-0.5">{ticketDetails.userName}</p>
                  <p className="text-xs text-slate-300">{ticketDetails.eventTitle}</p>
                  <p className="text-[10px] text-slate-500 font-mono mt-1">
                    Initial Check-in: {ticketDetails.checkedInAt} • Pass: {ticketDetails.code}
                  </p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs"
              >
                Clear
              </button>
            </div>
          )}

          {status === "INVALID" && (
            <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <XCircle size={16} className="text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-rose-300">Invalid Pass</p>
                  <p className="text-xs text-slate-300 mt-0.5">{errorMessage || "Ticket record not found."}</p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs"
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
