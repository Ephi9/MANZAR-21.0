"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const Scanner = dynamic(() => import('@yudiel/react-qr-scanner').then(mod => mod.Scanner), { ssr: false });

export default function AdminCheckInPage() {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [status, setStatus] = useState<"IDLE" | "SUCCESS" | "INVALID" | "ALREADY_CHECKED_IN">("IDLE");

  const handleScan = (result: any) => {
    if (result && result.length > 0) {
      const qrValue = result[0].rawValue;
      if (qrValue !== scanResult) {
        setScanResult(qrValue);
        // Simulate API call
        setTimeout(() => {
          setStatus(Math.random() > 0.5 ? "SUCCESS" : "INVALID");
        }, 500);
      }
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Live Check-In</h1>
        <p className="text-slate-400">Scan attendee QR codes to check them in.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
          <div className="text-sm font-medium text-slate-300">Scanner Active</div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-sm text-emerald-400">Live</span>
          </div>
        </div>
        
        <div className="relative aspect-square sm:aspect-video bg-black flex items-center justify-center overflow-hidden">
          {typeof window !== 'undefined' ? (
            <div className="w-full h-full max-w-md mx-auto relative">
              <Scanner onScan={handleScan} />
              
              {/* Glowing Target Reticle */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-48 h-48 sm:w-64 sm:h-64 border-2 border-blue-500/50 rounded-3xl relative">
                  <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-blue-500 rounded-tl-xl"></div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-blue-500 rounded-tr-xl"></div>
                  <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-blue-500 rounded-bl-xl"></div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-blue-500 rounded-br-xl"></div>
                  {/* Scanning line animation */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-blue-500/80 shadow-[0_0_8px_2px_rgba(59,130,246,0.5)] animate-[scan_2s_ease-in-out_infinite]"></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-slate-500">Loading scanner...</div>
          )}
        </div>

        {/* Status Card */}
        <div className="p-6">
          {status === "IDLE" && (
            <div className="text-center text-slate-400 py-4">
              Point camera at a ticket QR code
            </div>
          )}
          
          {status === "SUCCESS" && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-emerald-400">Check-In Successful</h3>
                <p className="text-white mt-1">Rahul Sharma</p>
                <p className="text-sm text-slate-400">Hackathon 2024</p>
              </div>
              <button onClick={() => setStatus("IDLE")} className="ml-auto text-sm text-slate-400 hover:text-white">Clear</button>
            </div>
          )}

          {status === "INVALID" && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-red-400">Invalid Ticket</h3>
                <p className="text-slate-300 mt-1">This QR code is not recognized.</p>
              </div>
              <button onClick={() => setStatus("IDLE")} className="ml-auto text-sm text-slate-400 hover:text-white">Clear</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
