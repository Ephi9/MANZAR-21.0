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
  Shield,
  Palette,
  FileText,
  ScrollText,
  Menu,
  X,
  LogOut,
  ExternalLink,
  Plus,
  Sparkles,
  ChevronRight,
  Activity,
  User as UserIcon,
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
    group: 'Core Management',
    items: [
      { name: 'Overview', href: '/admin', icon: LayoutDashboard },
      { name: 'Events', href: '/admin/events', icon: Calendar },
      { name: 'Schedule', href: '/admin/schedule', icon: Clock },
    ],
  },
  {
    group: 'Attendee Operations',
    items: [
      { name: 'Registrations', href: '/admin/registrations', icon: Users },
      { name: 'Live Check-In', href: '/admin/check-in', icon: ScanLine, badge: 'Live' },
      { name: 'Payments', href: '/admin/payments', icon: CreditCard },
    ],
  },
  {
    group: 'Site & Configuration',
    items: [
      { name: 'CMS & Content', href: '/admin/content', icon: FileText },
      { name: 'Users & Roles', href: '/admin/users', icon: Shield },
      { name: 'Theme Engine', href: '/admin/theme', icon: Palette },
      { name: 'Audit Log', href: '/admin/audit-log', icon: ScrollText },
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

  // Refine Core auth hooks
  const { data: identity, isLoading: isIdentityLoading } = useGetIdentity<IdentityData>();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const handleLogout = () => {
    logout();
  };

  // Determine current active page label for header
  const getCurrentPage = () => {
    if (pathname === '/admin') return { title: 'Overview', section: 'Core' };
    if (pathname === '/admin/events/new') return { title: 'Create Event', section: 'Events' };
    if (pathname.startsWith('/admin/events/') && pathname.endsWith('/edit')) return { title: 'Edit Event', section: 'Events' };
    if (pathname === '/admin/events') return { title: 'Events Directory', section: 'Events' };
    if (pathname === '/admin/schedule') return { title: 'Timeline & Schedule', section: 'Operations' };
    if (pathname === '/admin/registrations') return { title: 'Attendee Registrations', section: 'Operations' };
    if (pathname === '/admin/check-in') return { title: 'Live Gate Verification', section: 'Operations' };
    if (pathname === '/admin/payments') return { title: 'Financials & Orders', section: 'Operations' };
    if (pathname === '/admin/users') return { title: 'User Management', section: 'Configuration' };
    if (pathname === '/admin/content') return { title: 'CMS & Content', section: 'Configuration' };
    if (pathname === '/admin/theme') return { title: 'Theme Studio', section: 'Configuration' };
    if (pathname === '/admin/audit-log') return { title: 'Audit Trail', section: 'Configuration' };
    return { title: 'Admin Workspace', section: 'Admin' };
  };

  const pageInfo = getCurrentPage();

  return (
    <div className="flex h-screen bg-[#07090E] text-slate-100 overflow-hidden font-sans selection:bg-indigo-500 selection:text-white">
      {/* Mobile sidebar overlay */}
      {isMobileMenuOpen && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Close sidebar menu overlay"
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden transition-opacity cursor-pointer"
          onClick={() => setIsMobileMenuOpen(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setIsMobileMenuOpen(false);
          }}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-[#0B0F19] via-[#090D15] to-[#070A0F] border-r border-slate-800/80 flex flex-col transition-all duration-300 ease-in-out md:static md:translate-x-0 ${
          isMobileMenuOpen ? 'translate-x-0 shadow-2xl shadow-indigo-950/50' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800/60 bg-slate-900/40 backdrop-blur-md shrink-0">
          <Link
            href="/admin"
            className="flex items-center gap-3 group"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-200">
                <span className="font-heading text-xl tracking-tight">M</span>
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0B0F19]"></span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-extrabold tracking-wider text-white">MANZAR</span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold tracking-wider">
                  21.0
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Refine Control Center</p>
            </div>
          </Link>
          <button
            type="button"
            className="md:hidden text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800/60 transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* System Pulse Banner */}
        <div className="px-5 py-3 border-b border-slate-800/40 bg-slate-900/20 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-300 font-medium text-[11px]">System Live</span>
          </div>
          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
            ICT Mumbai
          </span>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-6 custom-scrollbar">
          {navigationGroups.map((group) => (
            <div key={group.group}>
              <div className="px-3 mb-2 text-[10px] font-mono uppercase tracking-wider text-slate-300 font-semibold flex items-center justify-between">
                <span>{group.group}</span>
              </div>
              <ul className="space-y-1">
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
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all duration-200 group relative ${
                          isActive
                            ? 'bg-gradient-to-r from-indigo-600/20 via-indigo-500/15 to-transparent text-white font-semibold border-l-2 border-indigo-400 shadow-sm shadow-indigo-950/40'
                            : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            size={18}
                            className={`transition-colors duration-200 ${
                              isActive
                                ? 'text-indigo-400'
                                : 'text-slate-500 group-hover:text-slate-300'
                            }`}
                          />
                          <span className="text-sm tracking-tight">{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            {item.badge}
                          </span>
                        )}
                        {isActive && !item.badge && (
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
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
        <div className="p-4 border-t border-slate-800/70 bg-[#0A0E18]/80 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/60">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-700 border border-indigo-400/30 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-950 shrink-0">
                {identity?.name ? identity.name.charAt(0).toUpperCase() : <UserIcon size={16} />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-semibold text-slate-200 truncate">
                    {isIdentityLoading ? 'Loading...' : identity?.name || 'Administrator'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase">
                    {identity?.role || 'ADMIN'}
                  </span>
                  <span className="text-[10px] text-slate-300">•</span>
                  <p className="text-[11px] text-slate-300 truncate max-w-[100px]">
                    {identity?.email || 'admin@manzar.org'}
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              title="Logout from Admin Workspace"
              aria-label="Logout"
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors shrink-0 disabled:opacity-50"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Shell */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Modern Top Header */}
        <header className="h-16 border-b border-slate-800/80 bg-[#090D16]/90 backdrop-blur-xl flex items-center justify-between px-4 sm:px-8 shrink-0 z-20 sticky top-0 shadow-sm shadow-black/20">
          {/* Left: Mobile Toggle & Breadcrumbs */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="md:hidden text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800/60 transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open mobile menu"
            >
              <Menu size={22} />
            </button>

            {/* Breadcrumb Path */}
            <div className="flex items-center gap-2 text-xs">
              <Link
                href="/admin"
                className="text-slate-400 hover:text-indigo-400 transition-colors font-medium hidden sm:inline"
              >
                Admin
              </Link>
              <ChevronRight size={14} className="text-slate-600 hidden sm:inline" />
              <span className="text-slate-400 hidden md:inline">{pageInfo.section}</span>
              <ChevronRight size={14} className="text-slate-600 hidden md:inline" />
              <span className="text-slate-100 font-semibold bg-slate-800/60 px-2.5 py-1 rounded-md border border-slate-700/60 shadow-xs">
                {pageInfo.title}
              </span>
            </div>
          </div>

          {/* Right: Quick Action CTAs & Return to Public Site */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Action: New Event */}
            <Link
              href="/admin/events/new"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white rounded-lg text-xs font-semibold shadow-md shadow-indigo-600/20 hover:shadow-indigo-600/40 transition-all duration-200"
            >
              <Plus size={14} />
              <span>New Event</span>
            </Link>

            {/* Return to Public Website */}
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700/90 text-slate-300 hover:text-white rounded-lg text-xs font-medium border border-slate-700/60 transition-colors shadow-xs"
            >
              <span>Live Site</span>
              <ExternalLink size={13} className="text-slate-400" />
            </Link>

            {/* Fast Logout CTA */}
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/60 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded-lg text-xs font-medium border border-slate-800 hover:border-rose-500/30 transition-colors disabled:opacity-50"
            >
              <LogOut size={13} />
              <span className="hidden lg:inline">{isLoggingOut ? 'Exiting...' : 'Sign Out'}</span>
            </button>
          </div>
        </header>

        {/* Scrollable Page Body */}
        <div className="flex-1 overflow-auto bg-[#07090E] p-4 sm:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
