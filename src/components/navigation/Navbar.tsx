'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { MobileMenu } from './MobileMenu';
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
  const isHomePage = pathname === '/';
  const { scrollY } = useScroll();
  const [hidden, setHidden] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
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
          hidden: { y: '-120%', opacity: 0 },
        }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="fixed inset-x-0 top-0 z-40 pointer-events-none pt-3 sm:pt-4 px-4 sm:px-6 md:px-10"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
          {/* Brand Logo & Title */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 group"
            aria-label="MANZAR Home"
          >
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-amber-400/40 bg-black/60 shadow-[0_0_15px_rgba(245,158,11,0.25)] group-hover:scale-105 group-hover:border-amber-400/70 transition-all">
              <Image
                src="/manzar-logo.png"
                alt="MANZAR 21.0 Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            {!isHomePage && (
              <div className="hidden sm:flex items-baseline gap-1.5">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white group-hover:text-amber-300 transition-colors leading-none font-heading">
                  MANZAR
                </span>
                <span className="text-xs sm:text-sm font-bold tracking-wider text-amber-400 font-mono leading-none">
                  21.0
                </span>
              </div>
            )}
          </Link>

          {/* Prompted Centered Frosted Glass Pill Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-full bg-white/5 px-1 py-1 ring-1 ring-white/10 backdrop-blur-xl shadow-2xl">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3.5 py-2 text-sm font-medium font-sans rounded-full transition-colors ${
                      isActive
                        ? 'text-white/90 bg-white/10'
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Link
                href="/events"
                className="ml-1 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-medium text-neutral-900 hover:bg-white/90 font-sans transition-colors"
              >
                <span>Explore</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </Link>
            </div>
          </nav>

          {/* Right Action: AWAAZ badge & User Profile Pill */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/awaaz"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-emerald-950/60 ring-1 ring-emerald-500/40 text-emerald-300 hover:text-emerald-200 backdrop-blur text-xs font-mono font-bold tracking-wider uppercase transition-all shadow-[0_0_12px_rgba(16,185,129,0.15)] hover:scale-105"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>AWAAZ</span>
            </Link>

            {user && (
              <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10 backdrop-blur">
                <span className="text-xs font-medium text-slate-200 font-sans">
                  {user.name}
                </span>
                {user.role === 'ADMIN' ? (
                  <Link
                    href="/admin"
                    className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-amber-400/20 text-amber-300 hover:bg-amber-400/30 border border-amber-400/30 transition-colors font-mono"
                  >
                    Admin
                  </Link>
                ) : (
                  <Link
                    href="/dashboard"
                    className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors font-mono"
                  >
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="text-xs text-slate-400 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Right Controls: AWAAZ Badge & Circular Frosted Glass Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/awaaz"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/5 ring-1 ring-emerald-500/40 text-emerald-300 text-[11px] font-mono font-bold tracking-wider uppercase backdrop-blur"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>AWAAZ</span>
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur hover:bg-white/20 transition-colors"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 text-white/90"
              >
                <path d="M4 5h16" />
                <path d="M4 12h16" />
                <path d="M4 19h16" />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        user={user}
      />
    </>
  );
}
