"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { checkInTicketAction } from "@/features/registration/guest-action";
import { CheckCircle2, AlertTriangle, XCircle, RefreshCw } from "lucide-react";

const Scanner = dynamic(() => import('@yudiel/react-qr-scanner').then(mod => mod.Scanner), { ssr: false });

export default function AdminCheckInPage() {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [status, setStatus] = useState<"IDLE" | "LOADING" | "SUCCESS" | "INVALID" | "ALREADY_CHECKED_IN">("IDLE");
  const [ticketDetails, setTicketDetails] = useState<{
    code?: string;
    userName?: string;
    eventTitle?: string;
    college?: string;
    checkedInAt?: string;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleScan = async (result: any) => {
    if (result && result.length > 0) {
      const qrValue = result[0].rawValue;
      if (qrValue && qrValue !== scanResult && status !== "LOADING") {
        setScanResult(qrValue);
        setStatus("LOADING");

        try {
          const res = await checkInTicketAction(qrValue);
          if (res.status === "SUCCESS") {
            setStatus("SUCCESS");
            setTicketDetails(res.ticket || null);
          } else if (res.status === "ALREADY_CHECKED_IN") {
            setStatus("ALREADY_CHECKED_IN");
            setTicketDetails(res.ticket || null);
          } else {
            setStatus("INVALID");
            setErrorMessage(res.message || "Unrecognized ticket code.");
          }
        } catch (err: any) {
          setStatus("INVALID");
          setErrorMessage(err.message || "Failed to process scan.");
        }
      }
    }
  };

  const handleReset = () => {
    setStatus("IDLE");
    setScanResult(null);
    setTicketDetails(null);
    setErrorMessage("");
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2 font-heading">Gate Live Check-In</h1>
        <p className="text-slate-400 text-sm">
          Point camera at attendee QR codes or tickets. Live attendance will be verified and recorded in the database.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
          <div className="text-sm font-medium text-slate-300 font-mono">Live Scanner Engine</div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase">Camera Ready</span>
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

        {/* Status Feedback Card */}
        <div className="p-6 bg-slate-950/60">
          {status === "IDLE" && (
            <div className="text-center text-slate-400 py-3 text-sm">
              Ready to scan. Align the ticket QR code in the box above.
            </div>
          )}

          {status === "LOADING" && (
            <div className="flex items-center justify-center gap-3 text-amber-400 py-4 font-mono text-sm">
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>Verifying ticket &amp; recording attendance...</span>
            </div>
          )}

          {status === "SUCCESS" && ticketDetails && (
            <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-xl p-5 flex items-start gap-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1 flex-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase">
                  Check-In Verified
                </span>
                <h3 className="text-lg font-bold text-white mt-1">{ticketDetails.userName}</h3>
                <p className="text-sm text-emerald-300 font-semibold">{ticketDetails.eventTitle}</p>
                <p className="text-xs text-slate-400">{ticketDetails.college}</p>
                <p className="text-xs text-emerald-400 font-mono pt-1">
                  Checked In At: {ticketDetails.checkedInAt} • Code: {ticketDetails.code}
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
                <p className="text-xs text-slate-300">{errorMessage || "No matching ticket record in database."}</p>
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
