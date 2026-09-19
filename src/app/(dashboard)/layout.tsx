import React from 'react';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // In a real app, verify session here and redirect if not logged in
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <nav className="fixed top-0 w-full z-50 border-b border-neutral-800 bg-black/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="text-xl font-bold bg-gradient-to-r from-[var(--manzar-primary)] to-purple-500 bg-clip-text text-transparent">
            MANZAR
          </Link>
          <div className="flex items-center gap-6 text-sm font-medium text-neutral-300">
            <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
            <Link href="/dashboard/tickets" className="hover:text-white transition-colors">Tickets</Link>
            <Link href="/dashboard/profile" className="hover:text-white transition-colors">Profile</Link>
            <button className="text-neutral-500 hover:text-white transition-colors">Logout</button>
          </div>
        </div>
      </nav>
      <main className="pt-24 pb-12 px-6 container mx-auto">
        {children}
      </main>
    </div>
  );
}
