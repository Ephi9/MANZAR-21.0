import React from 'react';
import Link from 'next/link';

export default function TicketsPage() {
  const tickets = [
    {
      id: 'tkt_1',
      ticketCode: 'MNZR-1234',
      status: 'ISSUED',
      event: { title: 'ProNite', date: new Date() }
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">My Tickets</h1>
        <p className="text-neutral-400">All your digital event passes.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {tickets.map(ticket => (
          <Link href={`/dashboard/tickets/${ticket.id}`} key={ticket.id} className="group bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-600 transition-colors">
            <div className="p-6">
              <div className="w-16 h-16 bg-white rounded-lg mb-4 flex items-center justify-center text-black font-bold">QR</div>
              <h3 className="font-bold text-white mb-1 group-hover:text-[var(--manzar-primary)] transition-colors">{ticket.event.title}</h3>
              <p className="text-sm text-neutral-400">{ticket.ticketCode}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
