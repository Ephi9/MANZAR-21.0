import React from 'react';
import Link from 'next/link';
// import { getUserRegistrations } from '@/features/registration/service';
// import { getSession } from '@/lib/auth';

export default async function DashboardPage() {
  // Mock data for UI demonstration
  const registrations = [
    {
      id: 'reg_1',
      event: { title: 'ProNite', price: 500, date: new Date() },
      status: 'CONFIRMED',
      ticket: { id: 'tkt_1' }
    },
    {
      id: 'reg_2',
      event: { title: 'Hackathon', price: 0, date: new Date() },
      status: 'PENDING',
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">My Dashboard</h1>
        <p className="text-neutral-400">Manage your event registrations and tickets.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {registrations.map((reg) => (
          <div key={reg.id} className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-white">{reg.event.title}</h3>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                reg.status === 'CONFIRMED' ? 'bg-green-500/10 text-green-500' :
                reg.status === 'PENDING' ? 'bg-yellow-500/10 text-yellow-500' :
                'bg-red-500/10 text-red-500'
              }`}>
                {reg.status}
              </span>
            </div>
            
            <p className="text-neutral-400 text-sm mb-6 flex-grow">
              {reg.event.date.toLocaleDateString()}
            </p>

            <div className="pt-4 border-t border-neutral-800 mt-auto">
              {reg.status === 'CONFIRMED' && reg.ticket ? (
                <Link href={`/dashboard/tickets/${reg.ticket.id}`} className="block w-full py-2 text-center bg-[var(--manzar-primary)] text-white rounded-lg hover:brightness-110 transition-all font-medium">
                  View Ticket
                </Link>
              ) : reg.status === 'PENDING' ? (
                <button className="block w-full py-2 text-center bg-white text-black rounded-lg hover:bg-neutral-200 transition-all font-medium">
                  Pay Now
                </button>
              ) : null}
            </div>
          </div>
        ))}
        {registrations.length === 0 && (
          <div className="col-span-full py-12 text-center text-neutral-500">
            You haven't registered for any events yet.
          </div>
        )}
      </div>
    </div>
  );
}
