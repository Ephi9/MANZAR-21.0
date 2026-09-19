import Link from "next/link";
import React from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold tracking-tight text-white">MANZAR <span className="text-blue-500">Admin</span></h1>
        </div>
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            <li><Link href="/admin" className="block px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">Overview</Link></li>
            <li><Link href="/admin/events" className="block px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">Events</Link></li>
            <li><Link href="/admin/registrations" className="block px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">Registrations</Link></li>
            <li><Link href="/admin/payments" className="block px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">Payments</Link></li>
            <li><Link href="/admin/check-in" className="block px-3 py-2 rounded-md hover:bg-slate-800 text-blue-400 font-medium transition-colors">Live Check-In</Link></li>
            <li><Link href="/admin/users" className="block px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">Users</Link></li>
            <li><Link href="/admin/theme" className="block px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">Theme Customizer</Link></li>
            <li><Link href="/admin/content" className="block px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">CMS & Content</Link></li>
            <li><Link href="/admin/audit-log" className="block px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">Audit Log</Link></li>
          </ul>
        </nav>
        <div className="p-4 border-t border-slate-800 text-sm text-slate-400">
          Logged in as Admin
        </div>
      </aside>
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-8 shrink-0">
          <div className="font-medium">Dashboard Workspace</div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">Return to main site</Link>
            <button className="px-4 py-2 text-sm bg-slate-800 hover:bg-slate-700 text-white rounded-md transition-colors">Logout</button>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
