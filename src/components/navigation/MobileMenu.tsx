'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LogOut, LogIn } from 'lucide-react';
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
  { name: 'Events', href: '/events' },
  { name: 'Schedule', href: '/schedule' },
  { name: 'Merch', href: '/merch' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
  { name: 'AWAAZ', href: '/awaaz' },
];

export function MobileMenu({ isOpen, onClose, user, onLogout }: MobileMenuProps) {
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

  const handleLogoutClick = () => {
    onClose();
    if (onLogout) {
      onLogout();
    } else {
      fetch('/api/auth/session', { method: 'DELETE' }).finally(() => {
        document.cookie = 'manzar-session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT; Max-Age=0;';
        window.location.href = '/';
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[var(--manzar-bg)] p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-amber-400/40">
                <Image
                  src="/manzar-logo.png"
                  alt="MANZAR 21.0 Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-stencil text-xl tracking-wider text-white">
                MANZAR <span className="text-amber-400 text-sm tracking-widest font-normal">21.0</span>
              </span>
            </div>
            <button
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="h-5 w-5 text-white/90" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-5 sm:gap-8 my-auto py-6">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between text-2xl sm:text-4xl font-bold tracking-tight text-[var(--manzar-text)] hover:text-amber-400 transition-colors py-1"
                >
                  <span>{link.name}</span>
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + navLinks.length * 0.05, duration: 0.4 }}
              className="mt-6 border-t border-white/10 pt-6"
            >
              {user ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[var(--manzar-text-muted)]">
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
                      className="w-full inline-flex items-center justify-center gap-2 text-base font-bold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>Sign In / Login</span>
                    </Button>
                  </Link>
                </div>
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-6 pb-4"
          >
            {[
              { name: 'Instagram', href: 'https://www.instagram.com/manzarict/' },
              { name: 'LinkedIn', href: 'https://www.linkedin.com/company/manzarict/' },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-[var(--manzar-text-muted)] hover:text-amber-400 transition-colors"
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
