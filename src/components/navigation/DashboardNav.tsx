'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { User, LayoutDashboard, LogOut, ArrowLeft } from 'lucide-react';
import { logoutAction } from '@/features/auth/actions';

export function DashboardNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch('/api/auth/session', { method: 'DELETE' });
    } catch {}
    try {
      await logoutAction();
    } catch {}
    document.cookie = 'manzar-session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT; Max-Age=0; Secure; SameSite=Lax;';
    router.push('/');
    router.refresh();
  };

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <nav aria-label="Account navigation" className="fixed top-0 inset-x-0 w-full z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="MANZAR Home">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-amber-400/40">
              <Image
                src="/manzar-logo.png"
                alt="MANZAR Logo"
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <span className="hidden sm:inline font-stencil text-lg tracking-wider text-white group-hover:text-amber-300 transition-colors">
              MANZAR <span className="text-amber-400 text-xs font-normal">21.0</span>
            </span>
          </Link>
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest hidden sm:inline-block pl-2 border-l border-white/10">
            DELEGATE PORTAL
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm font-medium font-mono">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                aria-label={item.name}
                aria-current={isActive ? 'page' : undefined}
                href={item.href}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
                  isActive
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={14} />
                <span className="hidden xs:inline">{item.name}</span>
              </Link>
            );
          })}

          <Link
            href="/"
            className="hidden md:inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors pl-2"
          >
            <ArrowLeft size={13} />
            <span>Festival Home</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-red-500/20 bg-red-500/10 text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer text-xs disabled:opacity-50"
          >
            <LogOut size={13} />
            <span>{isLoggingOut ? '...' : 'Logout'}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

