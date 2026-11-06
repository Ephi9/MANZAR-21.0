'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LogOut, LogIn, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  user?: { name: string; role: string } | null;
  onLogout?: () => void;
}

interface NavLink {
  name: string;
  href: string;
}

const navLinks: NavLink[] = [
  { name: 'Home', href: '/' },
  { name: 'Events', href: '/events' },
  { name: 'Schedule', href: '/schedule' },
  { name: 'Merch', href: '/merch' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
  { name: 'Awaaz', href: '/awaaz' },
];

export function MobileMenu({ isOpen, onClose, user, onLogout }: MobileMenuProps) {
  const pathname = usePathname();
  const router = useRouter();

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLogoutClick = () => {
    onClose();
    if (onLogout) {
      onLogout();
    } else {
      fetch('/api/auth/session', { method: 'DELETE' }).finally(() => {
        document.cookie = 'manzar-session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT; Max-Age=0; Secure; SameSite=Lax;';
        router.push('/');
        router.refresh();
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          data-testid="mobile-menu"
          data-lenis-prevent
          initial={{ opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[#09090b]/98 backdrop-blur-2xl p-6 overflow-y-auto"
        >
          {/* Header with Brand Logo Link and Close Button */}
          <div className="flex items-center justify-between shrink-0 pb-4 border-b border-white/10">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-3 group"
              aria-label="MANZAR Home"
            >
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-amber-400/40 group-hover:border-amber-400 transition-colors">
                <Image
                  src="/manzar-logo.png"
                  alt="MANZAR 21.0 Logo"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <span className="font-stencil text-xl tracking-wider text-white group-hover:text-amber-300 transition-colors">
                MANZAR <span className="text-amber-400 text-sm tracking-widest font-normal">21.0</span>
              </span>
            </Link>
            <button
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur hover:bg-white/20 active:scale-95 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400"
              aria-label="Close menu"
            >
              <X className="h-5 w-5 text-white/90" />
            </button>
          </div>

          {/* Navigation Links Area - scroll safe, all items visible */}
          <div className="flex-1 flex flex-col justify-start py-4 sm:py-6 space-y-4 sm:space-y-6 min-h-0">
            <nav className="flex flex-col space-y-1.5 sm:space-y-2" aria-label="Mobile Navigation">
              {navLinks.map((link, i) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * (i + 1), duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={`flex items-center justify-between text-xl sm:text-2xl font-bold tracking-tight transition-colors py-1.5 sm:py-2 px-3 rounded-xl ${
                        isActive
                          ? 'text-amber-400 bg-white/5 font-extrabold'
                          : 'text-white/90 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && (
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.9)]" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Auth and Action Section */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.3 }}
              className="mt-2 border-t border-white/10 pt-5"
            >
              {user ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between px-2">
                    <span className="text-sm font-medium text-zinc-400">
                      Signed in as <span className="text-white font-semibold">{user.name}</span>
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-mono uppercase font-bold rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                      {user.role}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {user.role === 'ADMIN' ? (
                      <Link href="/admin" onClick={onClose} className="w-full">
                        <Button className="w-full bg-amber-500 hover:bg-amber-400 text-black font-semibold">
                          Admin Panel
                        </Button>
                      </Link>
                    ) : (
                      <Link href="/dashboard" onClick={onClose} className="w-full">
                        <Button className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold">
                          Delegate Dashboard
                        </Button>
                      </Link>
                    )}
                    <Link href="/tickets" onClick={onClose} className="w-full">
                      <Button variant="outline" className="w-full border-white/20 hover:bg-white/10 text-white font-semibold">
                        My Passes & Tickets
                      </Button>
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogoutClick}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-300 hover:bg-red-500/20 text-sm font-medium transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link href="/login" onClick={onClose} className="w-full">
                    <Button
                      size="lg"
                      className="w-full inline-flex items-center justify-center gap-2 text-base font-bold bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all cursor-pointer"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>Sign In / Login</span>
                    </Button>
                  </Link>
                  <Link href="/register" onClick={onClose} className="w-full">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full inline-flex items-center justify-center gap-2 text-sm font-semibold border-white/20 hover:bg-white/10 text-white transition-all cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Register for MANZAR</span>
                    </Button>
                  </Link>
                </div>
              )}
            </motion.div>
          </div>

          {/* Social Links Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="flex justify-center gap-6 pt-4 pb-2 border-t border-white/10 shrink-0"
          >
            {[
              { name: 'Instagram', href: 'https://www.instagram.com/manzarict/' },
              { name: 'LinkedIn', href: 'https://www.linkedin.com/company/manzarict/' },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-400 hover:text-amber-400 transition-colors"
              >
                {social.name}
              </a>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
