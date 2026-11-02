"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useGetIdentity, useLogout } from '@refinedev/core';
import {
  LayoutDashboard,
  Calendar,
  Clock,
  Users,
  CreditCard,
  ScanLine,
  Menu,
  X,
  LogOut,
  ExternalLink,
  Plus,
  ChevronRight,
  User as UserIcon,
  ShoppingBag,
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  badge?: string;
}

interface NavGroup {
  group: string;
  items: NavItem[];
}

const navigationGroups: NavGroup[] = [
  {
    group: 'Festival Management',
    items: [
      { name: 'Overview', href: '/admin', icon: LayoutDashboard },
      { name: 'Events Directory', href: '/admin/events', icon: Calendar },
      { name: 'Timeline & Schedule', href: '/admin/schedule', icon: Clock },
    ],
  },
  {
    group: 'Attendee Operations',
    items: [
      { name: 'Registrations', href: '/admin/registrations', icon: Users },
      { name: 'Gate Check-In', href: '/admin/check-in', icon: ScanLine, badge: 'Live' },
      { name: 'Payments & Orders', href: '/admin/payments', icon: CreditCard },
      { name: 'Merchandise Orders', href: '/admin/merch', icon: ShoppingBag },
    ],
  },
];

interface IdentityData {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { data: identity, isLoading: isIdentityLoading } = useGetIdentity<IdentityData>();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const handleLogout = () => {
    logout();
  };

  const getCurrentPage = () => {
    if (pathname === '/admin') return { title: 'Overview', section: 'Festival' };
    if (pathname === '/admin/events/new') return { title: 'Create Event', section: 'Events' };
    if (pathname.startsWith('/admin/events/') && pathname.endsWith('/edit')) return { title: 'Edit Event', section: 'Events' };
    if (pathname === '/admin/events') return { title: 'Events Directory', section: 'Events' };
    if (pathname === '/admin/schedule') return { title: 'Timeline & Schedule', section: 'Schedule' };
    if (pathname === '/admin/registrations') return { title: 'Registrations', section: 'Operations' };
    if (pathname === '/admin/check-in') return { title: 'Gate Check-In', section: 'Operations' };
    if (pathname === '/admin/payments') return { title: 'Payments & Revenue', section: 'Finance' };
    if (pathname === '/admin/merch') return { title: 'Merchandise Orders', section: 'Operations' };
    return { title: 'Console', section: 'Admin' };
  };

  const pageInfo = getCurrentPage();

  return (
    <div className="flex h-screen bg-[#090A0F] text-slate-100 overflow-hidden font-sans selection:bg-slate-700 selection:text-white">
      {/* Mobile sidebar overlay */}
      {isMobileMenuOpen && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Close sidebar menu overlay"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden cursor-pointer"
          onClick={() => setIsMobileMenuOpen(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setIsMobileMenuOpen(false);
          }}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0B0D13] border-r border-slate-800/80 flex flex-col transition-all duration-200 md:static md:translate-x-0 ${
          isMobileMenuOpen ? 'translate-x-0 shadow-2xl shadow-black/80' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800/80 shrink-0">
          <Link
            href="/admin"
            className="flex items-center gap-2.5"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="w-8 h-8 rounded-lg bg-white text-slate-950 flex items-center justify-center font-bold text-sm tracking-tight shadow-xs">
              M
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold tracking-tight text-white">MANZAR</span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700/60 font-medium">
                  21.0
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-none mt-0.5">ICT Mumbai • Console</p>
            </div>
          </Link>
          <button
            type="button"
            className="md:hidden text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5 custom-scrollbar">
          {navigationGroups.map((group) => (
            <div key={group.group}>
              <div className="px-3 mb-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                {group.group}
              </div>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== '/admin' && pathname.startsWith(item.href));
                  const Icon = item.icon;

                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          isActive
                            ? 'bg-slate-800 text-white font-semibold border border-slate-700/60'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon
                            size={16}
                            className={isActive ? 'text-indigo-400' : 'text-slate-500'}
                          />
                          <span>{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className="px-1.5 py-0.2 text-[9px] font-mono font-semibold uppercase rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* User Identity & Logout Footer */}
        <div className="p-3 border-t border-slate-800/80 bg-[#0B0D13]">
          <div className="flex items-center justify-between gap-2.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800/70">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-md bg-slate-800 border border-slate-700 flex items-center justify-center font-medium text-xs text-slate-200 shrink-0">
                {identity?.name ? identity.name.charAt(0).toUpperCase() : <UserIcon size={14} />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-200 truncate">
                  {isIdentityLoading ? 'Loading...' : identity?.name || 'Administrator'}
                </p>
                <p className="text-[10px] text-slate-500 truncate">
                  {identity?.email || 'admin@manzar.org'}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              title="Sign Out"
              aria-label="Logout"
              className="p-1.5 text-slate-500 hover:text-slate-200 hover:bg-slate-800 rounded-md transition-colors shrink-0 disabled:opacity-50"
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Shell */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Top Header */}
        <header className="h-14 border-b border-slate-800/80 bg-[#0B0D13]/80 backdrop-blur-md flex items-center justify-between px-4 sm:px-8 shrink-0 z-20 sticky top-0">
          {/* Left: Mobile Toggle & Breadcrumbs */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="md:hidden text-slate-400 hover:text-white p-1.5 rounded-md hover:bg-slate-800 transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open mobile menu"
            >
              <Menu size={18} />
            </button>

            {/* Breadcrumb Path */}
            <div className="flex items-center gap-1.5 text-xs">
              <Link
                href="/admin"
                className="text-slate-500 hover:text-slate-300 transition-colors font-medium hidden sm:inline"
              >
                Admin
              </Link>
              <ChevronRight size={13} className="text-slate-600 hidden sm:inline" />
              <span className="text-slate-500 hidden md:inline">{pageInfo.section}</span>
              <ChevronRight size={13} className="text-slate-600 hidden md:inline" />
              <span className="text-slate-200 font-medium">
                {pageInfo.title}
              </span>
            </div>
          </div>

          {/* Right: Quick Action CTAs & Return to Public Site */}
          <div className="flex items-center gap-2">
            <Link
              href="/admin/events/new"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-colors shadow-xs"
            >
              <Plus size={13} />
              <span>New Event</span>
            </Link>

            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-lg text-xs font-medium border border-slate-800 transition-colors"
            >
              <span>Public Site</span>
              <ExternalLink size={12} className="text-slate-500" />
            </Link>

            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              title="Sign Out"
              className="p-1.5 text-slate-500 hover:text-slate-300 hover:bg-slate-800/60 rounded-lg transition-colors disabled:opacity-50"
            >
              <LogOut size={14} />
            </button>
          </div>
        </header>

        {/* Scrollable Page Body */}
        <div className="flex-1 overflow-auto bg-[#090A0F] p-5 sm:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminShell;
