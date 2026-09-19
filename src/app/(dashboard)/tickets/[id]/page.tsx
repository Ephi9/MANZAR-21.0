import React from 'react';
import { TicketPass } from '@/features/tickets/components/TicketPass';

export default async function TicketViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const ticketData = {
    id,
    ticketCode: `MNZ-${id.substring(0, 6).toUpperCase()}`,
    status: 'VALID',
    event: { 
      title: 'Symphony of Strings & Beats', 
      date: new Date('2026-10-15T18:00:00Z'), 
      time: '18:00 IST', 
      venue: 'ICT Main Amphitheatre, Mumbai' 
    },
    user: { name: 'Aarav Sharma' },
  };
  
  const mockQrDataUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] py-8">
      <div className="mb-8 text-center print:hidden">
        <h1 className="text-3xl font-extrabold text-white">Your Official Festival Pass</h1>
        <p className="text-slate-400 mt-2 text-sm">Present this secure digital ticket or QR at the gate.</p>
      </div>
      <TicketPass ticket={ticketData} qrDataUrl={mockQrDataUrl} />
    </div>
  );
}
