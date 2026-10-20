"use client";

import Link from "next/link";
import React, { useState, useEffect, useTransition } from "react";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  CreditCard, 
  ScanLine, 
  Shield, 
  Palette, 
  FileText, 
  ScrollText,
  Menu,
  X,
  LogOut,
  ChevronLeft
} from "lucide-react";
import { logoutAction } from "@/features/auth/actions";

const navItems = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Events", href: "/admin/events", icon: Calendar },
  { name: "Registrations", href: "/admin/registrations", icon: Users },
  { name: "Payments", href: "/admin/payments", icon: CreditCard },
  { name: "Live Check-In", href: "/admin/check-in", icon: ScanLine },
  { name: "Users", href: "/admin/users", icon: Shield },
  { name: "Theme Customizer", href: "/admin/theme", icon: Palette },
  { name: "CMS & Content", href: "/admin/content", icon: FileText },
  { name: "Audit Log", href: "/admin/audit-log", icon: ScrollText },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [user, setUser] = useState<{name: string, email: string} | null>(null);

  useEffect(() => {
    // Fetch current user from session
    fetch('/api/auth/session')
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.user) {
          setUser(data.user);
        } else {
          setUser({ name: "Admin User", email: "admin@manzar.org" });
        }
      })
      .catch(() => setUser({ name: "Admin User", email: "admin@manzar.org" }));
  }, []);

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
      window.location.href = "/";
    });
  };

  const getPageTitle = () => {
    const currentItem = navItems.find(item => item.href === pathname);
    if (currentItem) return currentItem.name;
    
    // For nested routes
    if (pathname.startsWith('/admin/events/')) return "Event Management";
    return "Admin Dashboard";
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Mobile sidebar overlay */}
      {isMobileMenuOpen && (
        <button 
          type="button"
          aria-label="Close sidebar menu overlay"
          className="fixed inset-0 z-40 bg-black/50 md:hidden transition-opacity cursor-default w-full h-full border-0 p-0"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm shrink-0">
          <Link href="/admin" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
              M
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              MANZAR <span className="text-indigo-400 font-medium">Admin</span>
            </h1>
          </Link>
          <button 
            className="md:hidden text-slate-400 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-6 custom-scrollbar">
          <ul className="space-y-1.5 px-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
              const Icon = item.icon;
              
              return (
                <li key={item.name}>
                  <Link 
                    href={item.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                      isActive 
                        ? "bg-indigo-500/10 text-indigo-400 font-medium border border-indigo-500/20" 
                        : "text-slate-400 hover:bg-slate-800/80 hover:text-slate-200"
                    }`}
                  >
                    <Icon size={18} className={isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300 transition-colors"} />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
              <span className="text-sm font-medium text-slate-300">
                {user?.name?.charAt(0) || "A"}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-200 truncate">{user?.name || "Loading..."}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email || "..."}</p>
            </div>
          </div>
        </div>
      </aside>
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-4 sm:px-8 shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden text-slate-400 hover:text-white p-1 transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="hidden sm:flex items-center text-sm text-slate-500 mb-0.5">
              <span className="hover:text-slate-300 transition-colors cursor-default">Admin</span>
              <span className="mx-2">/</span>
              <span className="text-slate-200 font-medium">{getPageTitle()}</span>
            </div>
            <div className="sm:hidden font-medium text-slate-200">{getPageTitle()}</div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <Link 
              href="/" 
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors px-3 py-2 rounded-md hover:bg-slate-800"
            >
              <ChevronLeft size={16} />
              Return to Site
            </Link>
            <button 
              onClick={handleLogout}
              disabled={isPending}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-all duration-200 border border-slate-700 hover:border-slate-600 disabled:opacity-50"
            >
              <LogOut size={16} className={isPending ? "text-slate-500" : "text-slate-400"} />
              <span className="hidden sm:inline">{isPending ? "Logging out..." : "Logout"}</span>
            </button>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto bg-slate-950 p-4 sm:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
