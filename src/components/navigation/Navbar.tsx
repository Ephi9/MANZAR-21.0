'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Search, ShoppingBag } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import { logoutAction } from '@/features/auth/actions';
import { useMerchCart } from '@/components/merch/MerchCartContext';

export interface NavbarProps {
  user?: { name: string; role: string } | null;
}

const navLinks = [
  { name: 'Events', href: '/events' },
  { name: 'Register', href: '/register' },
  { name: 'Schedule', href: '/schedule' },
  { name: 'Merch', href: '/merch' },
  { name: 'Archive', href: '/archive' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
];

export function Navbar({ user: initialUser }: NavbarProps) {
  const [user, setUser] = React.useState(initialUser ?? null);

  React.useEffect(() => {
    if (initialUser !== undefined && initialUser !== null) {
      setUser(initialUser);
      return;
    }
    if (typeof document !== 'undefined' && document.cookie.includes('manzar-session')) {
      fetch('/api/auth/session')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.user) {
            setUser({ name: data.user.name, role: data.user.role });
          }
        })
        .catch(() => {});
    }
  }, [initialUser]);

  const pathname = usePathname();
  const router = useRouter();
  const isMerchPage = pathname === '/merch' || pathname.startsWith('/merch/');
  const { totalItems, totalPrice, openCart } = useMerchCart();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);
  const [eventSearch, setEventSearch] = React.useState('');
  const lastYRef = React.useRef(0);

  React.useEffect(() => {
    setEventSearch(pathname === '/events' ? new URLSearchParams(window.location.search).get('search') ?? '' : '');
  }, [pathname]);

  const updateEventSearch = (value: string) => {
    setEventSearch(value);
    router.replace(value ? `/events?search=${encodeURIComponent(value)}` : '/events', { scroll: false });
  };

  useMotionValueEvent(scrollY, 'change', (y) => {
    if (isMerchPage) return; // Keep top navbar fixed and visible on merch page so cart remains pinned at top right
    const difference = y - lastYRef.current;
    if (Math.abs(difference) > 50) {
      setHidden(difference > 0 && y > 100);
      lastYRef.current = y;
    }
  });

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch('/api/auth/session', { method: 'DELETE' });
    } catch {
      // ignore network errors
    }
    try {
      await logoutAction();
    } catch {
      // safe-action ignore
    }
    document.cookie = 'manzar-session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT; Max-Age=0; Secure; SameSite=Lax;';
    router.push('/');
    router.refresh();
  };

  // Remove top bar when in awaaz page
  if (pathname === '/awaaz' || pathname === '/awwaz' || pathname === '/gallery') {
    return null;
  }

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: '-120%', opacity: 0 },
        }}
        animate={hidden && !isMerchPage ? 'hidden' : 'visible'}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="fixed inset-x-0 top-0 z-40 pointer-events-none pt-3 sm:pt-4 px-4 sm:px-6 md:px-10 transform-gpu will-change-transform"
      >
        <div className="relative max-w-[1600px] mx-auto flex items-center justify-between pointer-events-auto min-h-[44px] rounded-full bg-black/30 px-3 py-2 ring-1 ring-white/10 backdrop-blur-xl shadow-[0_0_28px_rgba(245,158,11,0.16)] transition-shadow duration-500 hover:shadow-[0_0_34px_rgba(245,158,11,0.24)]">
          {/* Brand Logo & Title (Top-Left) */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 group z-10 shrink-0"
            aria-label="MANZAR Home"
          >
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-amber-400/40 bg-black/60 shadow-[0_0_15px_rgba(245,158,11,0.25)] group-hover:scale-105 group-hover:border-amber-400/70 transition-all">
              <Image
                src="/manzar-logo.png"
                alt="MANZAR 21.0 Logo"
                fill
                sizes="40px"
                className="object-cover"
                loading="eager"
                priority
              />
            </div>
            <div className={`${isMerchPage ? 'hidden sm:flex' : 'flex'} items-baseline gap-1.5 font-stencil`}>
                <span className="text-xl sm:text-2xl font-normal tracking-wider text-white group-hover:text-amber-300 transition-colors leading-none">
                  MANZAR
                </span>
                <span className="text-xs sm:text-sm font-normal tracking-widest text-amber-400 leading-none">
                  21.0
                </span>
            </div>
          </Link>

          {/* Mathematically Centered Frosted Glass Pill Navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-2 absolute left-1/2 -translate-x-1/2 z-0">
            <div className="relative flex items-center gap-1 rounded-full bg-white/10 px-1 py-1 ring-1 ring-white/15 backdrop-blur-xl shadow-2xl">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3 py-2 text-sm font-medium font-sans rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-amber-300 ${
                      isActive
                        ? 'text-white'
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbarActivePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-white/12 border border-white/15 shadow-[0_0_16px_rgba(245,158,11,0.2)] -z-10"
                      />
                    )}
                    {link.name}
                  </Link>
                );
              })}
              <Link
                href="/awaaz"
                className="ml-1 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-medium text-neutral-900 hover:bg-white/90 font-sans transition-colors focus-visible:outline-2 focus-visible:outline-amber-300"
              >
                <span>Awaaz</span>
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

          {/* Right Action: Merch Cart Button (on /merch) + User Profile Pill or Login Button */}
          <div className="hidden xl:flex items-center gap-3 z-10 shrink-0">
            {pathname === '/events' && (
              <label className="inline-flex h-10 w-56 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 text-white/70 backdrop-blur-md">
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                <input type="search" aria-label="Search events, categories, or venues" placeholder="Search events..." value={eventSearch} onChange={(e) => updateEventSearch(e.target.value)} className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/45" />
              </label>
            )}
            {isMerchPage && (
              <button
                type="button"
                onClick={openCart}
                aria-label={
                  totalItems > 0
                    ? `Open festival merch bag, ${totalItems} items, total ₹${totalPrice}`
                    : 'Open festival merch bag'
                }
                data-testid="navbar-merch-cart"
                className="group relative inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-mono font-bold text-white backdrop-blur-md shadow-lg transition-all duration-200 hover:bg-white/20 hover:border-white/40 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <div className="relative flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-white transition-transform duration-200 group-hover:rotate-[-6deg]" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1.5 -right-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-orange-600 px-1 text-[9px] font-mono font-bold text-white shadow">
                      {totalItems}
                    </span>
                  )}
                </div>
                <span>
                  {totalItems > 0 ? (
                    <span className="flex items-center gap-1.5 font-mono">
                      <span>Bag</span>
                      <span className="text-zinc-400">·</span>
                      <span className="text-orange-400 font-bold">₹{totalPrice}</span>
                    </span>
                  ) : (
                    <span>Cart</span>
                  )}
                </span>
              </button>
            )}

            {user ? (
              <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10 backdrop-blur">
                <span className="max-w-24 truncate text-xs font-medium text-slate-200 font-sans">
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
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isLoggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black text-xs font-bold uppercase tracking-wider font-mono shadow-[0_0_15px_rgba(245,158,11,0.25)] transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Login</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" y1="12" x2="3" y2="12" />
                </svg>
              </Link>
            )}
          </div>

          {/* Mobile Right Controls: Merch Cart Button (on /merch) + Circular Frosted Glass Toggle */}
          <div className="flex items-center gap-2 xl:hidden z-10 shrink-0">
            {pathname === '/events' && (
              <label className="inline-flex h-10 w-32 items-center gap-1.5 rounded-full bg-white/10 px-2.5 ring-1 ring-white/15 backdrop-blur" aria-label="Search events">
                <Search className="h-4 w-4 text-white/90" aria-hidden="true" />
                <input type="search" value={eventSearch} onChange={(e) => updateEventSearch(e.target.value)} placeholder="Search" className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/45" aria-label="Search events, categories, or venues" />
              </label>
            )}
            {isMerchPage && (
              <button
                type="button"
                onClick={openCart}
                aria-label={
                  totalItems > 0
                    ? `Open festival merch bag, ${totalItems} items, total ₹${totalPrice}`
                    : 'Open festival merch bag'
                }
                data-testid="navbar-merch-cart-mobile"
                className="relative inline-flex h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 text-xs font-mono font-bold text-white backdrop-blur-md transition-all active:scale-95 cursor-pointer"
              >
                <div className="relative flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-white" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1.5 -right-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-orange-600 px-1 text-[8px] font-mono font-bold text-white shadow">
                      {totalItems}
                    </span>
                  )}
                </div>
                {totalItems > 0 && (
                  <span className="text-orange-400 font-mono text-[11px] font-bold">
                    ₹{totalPrice}
                  </span>
                )}
              </button>
            )}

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
        onLogout={handleLogout}
      />
    </>
  );
}
