'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar, MapPin, Sparkles, Printer } from 'lucide-react';

interface TicketPassProps {
  ticket: {
    id: string;
    ticketCode: string;
    status: string;
    event: { title: string; date: Date; time: string; venue: string };
    user: { name: string };
  };
  qrDataUrl: string;
}

export function TicketPass({ ticket, qrDataUrl }: TicketPassProps) {
  const handlePrint = () => {
    window.print();
  };

  const concertBackground = '/images/gallery/events/live-performer-energy.jpg';
  const rawTitle = ticket.event.title || '';
  const isCompetitionPreReg =
    rawTitle.toLowerCase().includes('camp') ||
    rawTitle.toLowerCase().includes('pre-registration') ||
    rawTitle.toLowerCase().includes('competitions') ||
    rawTitle.toLowerCase().includes('manzar night') ||
    !rawTitle;

  const displayTitle = isCompetitionPreReg
    ? 'MANZAR 21.0 Competitions'
    : rawTitle;

  const rawVenue = ticket.event.venue || '';
  const displayVenue = isCompetitionPreReg
    ? 'ICT Mumbai Campus (Main Arena & Auditoriums)'
    : rawVenue;

  const displayDate = '8-12 JAN 2027';

  return (
    <div className="relative flex flex-col items-center p-6 sm:p-8 bg-neutral-950 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.95)] max-w-md w-full border border-amber-500/35 overflow-hidden print:bg-white print:border-none print:shadow-none print:text-black">
      {/* Stunning atmosphere background image */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden print:hidden select-none">
        <Image
          src={concertBackground}
          alt="MANZAR Festival Atmosphere"
          fill
          priority
          sizes="(max-width: 640px) 100vw, 450px"
          className="object-cover object-center brightness-[0.28] saturate-[1.3] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-black/95" />
        <div className="absolute top-0 inset-x-0 h-36 bg-amber-500/15 blur-2xl" />
      </div>

      {/* Ticket Content */}
      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Ticket Header */}
        <div className="w-full text-center border-b border-amber-500/25 pb-4 mb-5 border-dashed print:border-neutral-300">
          <div className="flex items-center justify-center gap-1.5 text-amber-400 font-mono text-[11px] tracking-widest uppercase mb-1">
            <Sparkles size={12} />
            <span>COMPETITION PRE-REGISTRATION PASS</span>
          </div>
          <h2 className="text-3xl font-normal font-stencil tracking-wider bg-gradient-to-r from-amber-300 via-orange-400 to-amber-400 bg-clip-text text-transparent print:text-black">
            MANZAR 21.0
          </h2>
          <p className="text-neutral-400 text-xs font-mono tracking-wide">
            Institute of Chemical Technology, Mumbai
          </p>
        </div>

        {/* Event Details */}
        <div className="w-full mb-6 text-left">
          <div className="flex items-baseline justify-between mb-1 gap-2">
            <h3 className="text-2xl font-black text-white print:text-black tracking-tight font-heading">
              {displayTitle}
            </h3>
            <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
              PRIORITY ACCESS
            </span>
          </div>
          <p className="text-neutral-300 print:text-neutral-700 text-sm font-medium">
            Delegate: <span className="text-white font-bold">{ticket.user.name}</span>
          </p>

          <div className="grid grid-cols-2 gap-2.5 mt-4 text-xs text-neutral-300 print:text-neutral-600 font-mono">
            <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 backdrop-blur-sm">
              <span className="block text-[10px] uppercase tracking-wider text-amber-400 font-bold mb-0.5">Dates</span>
              <span className="font-bold text-white text-sm">{displayDate}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 backdrop-blur-sm">
              <span className="block text-[10px] uppercase tracking-wider text-amber-400 font-bold mb-0.5">Scope</span>
              <span className="font-semibold text-white">Competitions</span>
            </div>
            <div className="col-span-2 p-2.5 rounded-xl bg-black/50 border border-white/10 backdrop-blur-sm">
              <span className="block text-[10px] uppercase tracking-wider text-amber-400 font-bold mb-0.5">Venue</span>
              <span className="font-semibold text-white leading-snug">{displayVenue}</span>
            </div>
            <div className="col-span-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-[11px] text-amber-200/90 leading-relaxed font-mono">
              ✨ <strong className="text-amber-300 font-bold">Purpose:</strong> Early notification &amp; priority registration booking for MANZAR 21.0 inter-college competitions (8–12 Jan 2027).
              <span className="block text-[10px] text-slate-400 mt-1">
                *Notice: This pass is for competitions only. Celebrity concert passes &amp; pronite tickets will be released separately.
              </span>
            </div>
          </div>
        </div>

        {/* QR Section */}
        <div className="w-full flex flex-col items-center bg-white p-5 rounded-2xl relative shadow-2xl print:p-0 print:bg-transparent">
          {ticket.status === 'CHECKED_IN' && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-2xl backdrop-blur-sm z-10 print:hidden">
              <span className="text-emerald-400 font-bold text-xl border-4 border-emerald-400 px-4 py-2 rounded-lg transform -rotate-12 uppercase tracking-widest font-mono">
                CHECKED IN
              </span>
            </div>
          )}
          {qrDataUrl ? (
            <Image
              src={qrDataUrl}
              alt="Gate Entry QR"
              width={220}
              height={220}
              className="w-48 h-48 object-contain"
            />
          ) : (
            <div className="w-48 h-48 flex items-center justify-center bg-neutral-100 rounded-lg text-neutral-400 font-mono text-xs">
              Generating Secure QR...
            </div>
          )}
          <div className="mt-3 px-3 py-1 rounded bg-black/5 border border-black/10">
            <p className="text-black font-mono font-bold text-xs tracking-widest">{ticket.ticketCode}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full mt-6 flex justify-center gap-4 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white border border-white/20 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Printer size={14} />
            <span>Download / Print Pass</span>
          </button>
        </div>
      </div>
    </div>
  );
}
