'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { MoreVertical, Search } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import { Button } from '@/components/ui/button';
import { SearchModal } from '@/components/shared/SearchModal';
import { logoutAction } from '@/features/auth/actions';

export interface NavbarProps {
  user?: { name: string; role: string } | null;
}

const navLinks = [
  { name: 'Events', href: '/events' },
  { name: 'Schedule', href: '/schedule' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
];

export function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const lastYRef = React.useRef(0);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const difference = y - lastYRef.current;
    if (Math.abs(difference) > 50) {
      setHidden(difference > 0 && y > 100);
      lastYRef.current = y;
    }
  });

  const handleLogout = async () => {
    await logoutAction();
  };

  // Remove top bar when in awaaz page
  if (pathname === '/awaaz' || pathname === '/awwaz') {
    return null;
  }

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: '-100%', opacity: 0 },
        }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="fixed inset-x-0 top-0 z-40 flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6 md:px-12 bg-gradient-to-b from-black/95 via-black/85 to-black/75 backdrop-blur-xl border-b border-white/10"
      >
        {/* Luminous interface gradient line between status bar and page */}
        <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/40 via-emerald-400/35 to-transparent pointer-events-none" />

        {/* Downward ambient interface gradient into pages */}
        <div className="absolute inset-x-0 top-full h-5 sm:h-7 bg-gradient-to-b from-black/80 via-black/25 to-transparent pointer-events-none" />
        <Link href="/" className="flex items-center gap-3 group" data-cursor="Home">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-amber-400/40 shadow-[0_0_15px_rgba(245,158,11,0.2)] group-hover:scale-105 transition-transform">
            <Image
              src="/manzar-logo.png"
              alt="MANZAR 21.0 Logo"
              fill
              unoptimized
              className="object-cover"
              priority
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-amber-300 transition-colors leading-none font-heading">
              MANZAR
            </span>
            <span className="text-[10px] font-bold tracking-widest text-amber-400 uppercase leading-tight font-mono">
              21.0 • ICT MUMBAI
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              data-cursor={`Go to ${link.name}`}
              className="group relative flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              <span>{link.name}</span>
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-amber-400 transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {/* Top Status Bar: Dedicated AWAAZ Access */}
          <Link
            href="/awaaz"
            data-cursor="AWAAZ"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/40 hover:border-emerald-400 text-emerald-300 hover:text-white shadow-[0_0_12px_rgba(16,185,129,0.2)] transition-all hover:scale-105 group"
          >
            <div className="relative w-5 h-5 rounded-full overflow-hidden bg-black/90 p-0.5 shrink-0 border border-emerald-400/60 shadow-sm group-hover:scale-110 transition-transform">
              <Image
                src="/awaaz-logo.png"
                alt="Awaaz Logo"
                width={20}
                height={20}
                className="object-contain invert"
              />
            </div>
            <span className="text-xs font-bold tracking-wider">Awaaz</span>
          </Link>

          {/* Small search icon button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-400/50 shadow-sm transition-all hover:scale-105"
            data-cursor="Search"
            aria-label="Search"
            title="Search (⌘K)"
          >
            <Search className="w-3.5 h-3.5 text-amber-400" />
          </button>

          {user && (
            <div className="flex items-center gap-3 pl-2">
              <span className="text-sm font-medium text-slate-200">
                {user.name}
              </span>
              <div className="flex items-center gap-2">
                {user.role === 'ADMIN' ? (
                  <Link href="/admin">
                    <Button variant="outline" size="sm">Admin</Button>
                  </Link>
                ) : (
                  <Link href="/dashboard">
                    <Button variant="outline" size="sm">Dashboard</Button>
                  </Link>
                )}
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile Awaaz access on top right */}
          <Link
            href="/awaaz"
            aria-label="Awaaz"
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold"
          >
            <div className="relative w-4 h-4 rounded-full overflow-hidden bg-black/90 p-0.5 shrink-0 border border-emerald-400/50">
              <Image src="/awaaz-logo.png" alt="Awaaz" width={16} height={16} className="object-contain invert" />
            </div>
            <span className="text-[11px] font-bold tracking-wider">Awaaz</span>
          </Link>
          <button
            onClick={() => setIsSearchOpen(true)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:text-white bg-slate-900/80 border border-slate-700/80"
            aria-label="Search"
            title="Search"
          >
            <Search className="w-4 h-4 text-amber-400" />
          </button>
          <button
            className="text-slate-300 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open Menu"
          >
            <MoreVertical className="h-6 w-6 text-slate-200 hover:text-white" />
          </button>
        </div>
      </motion.header>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        user={user}
      />
    </>
  );
}
