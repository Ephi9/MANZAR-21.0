'use client';

import React, { useEffect, useState } from 'react';
import { generateTicketQRData } from '../service'; // Assume client wrapper or pre-fetched data
import Image from 'next/image';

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

  return (
    <div className="flex flex-col items-center p-6 bg-neutral-900 rounded-xl shadow-2xl max-w-md w-full border border-neutral-800 print:bg-white print:border-none print:shadow-none print:text-black">
      {/* Ticket Header */}
      <div className="w-full text-center border-b border-neutral-800 pb-4 mb-4 border-dashed print:border-neutral-300">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-[var(--manzar-primary)] to-purple-500 bg-clip-text text-transparent print:text-black">MANZAR 21.0</h2>
        <p className="text-neutral-400 text-sm">Institute of Chemical Technology, Mumbai</p>
      </div>

      {/* Event Details */}
      <div className="w-full mb-6">
        <h3 className="text-xl font-bold text-white print:text-black mb-1">{ticket.event.title}</h3>
        <p className="text-neutral-300 print:text-neutral-700 font-medium">{ticket.user.name}</p>
        
        <div className="grid grid-cols-2 gap-4 mt-4 text-sm text-neutral-400 print:text-neutral-600">
          <div>
            <span className="block text-xs uppercase tracking-wider text-neutral-500">Date</span>
            <span className="font-semibold">{new Date(ticket.event.date).toLocaleDateString()}</span>
          </div>
          <div>
            <span className="block text-xs uppercase tracking-wider text-neutral-500">Time</span>
            <span className="font-semibold">{ticket.event.time}</span>
          </div>
          <div className="col-span-2">
            <span className="block text-xs uppercase tracking-wider text-neutral-500">Venue</span>
            <span className="font-semibold">{ticket.event.venue}</span>
          </div>
        </div>
      </div>

      {/* QR Section */}
      <div className="w-full flex flex-col items-center bg-white p-4 rounded-lg relative print:p-0 print:bg-transparent">
        {ticket.status === 'CHECKED_IN' && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-lg backdrop-blur-sm z-10 print:hidden">
            <span className="text-green-500 font-bold text-xl border-4 border-green-500 px-4 py-2 rounded-lg transform -rotate-12 uppercase tracking-widest">Used</span>
          </div>
        )}
        <Image src={qrDataUrl} alt="Ticket QR" width={200} height={200} className="w-48 h-48 object-contain" />
        <p className="mt-3 text-black font-mono text-xs tracking-widest">{ticket.ticketCode}</p>
      </div>

      {/* Actions */}
      <div className="w-full mt-6 flex justify-center gap-4 print:hidden">
        <button 
          onClick={handlePrint}
          className="px-6 py-2 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-colors"
        >
          Print / PDF
        </button>
      </div>
    </div>
  );
}
