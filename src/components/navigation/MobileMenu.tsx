'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  user?: { name: string; role: string } | null;
}

interface NavLink {
  name: string;
  href: string;
  badge?: string;
}

const navLinks: NavLink[] = [
  { name: 'Events', href: '/events' },
  { name: 'Schedule', href: '/schedule' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
  { name: 'AWAAZ', href: '/awaaz', badge: 'CSR' },
];

export function MobileMenu({ isOpen, onClose, user }: MobileMenuProps) {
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[var(--manzar-bg)] p-6"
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
              <span className="font-heading font-black text-xl tracking-tight text-white">
                MANZAR <span className="text-amber-400 font-mono text-sm">21.0</span>
              </span>
            </div>
            <button
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur hover:bg-white/20 transition-colors"
              aria-label="Close menu"
            >
              <X className="h-5 w-5 text-white/90" />
            </button>

          </div>

          <div className="flex flex-1 flex-col justify-center gap-8">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between text-3xl sm:text-4xl font-bold tracking-tight text-[var(--manzar-text)] hover:text-amber-400 transition-colors py-1"
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="px-2.5 py-0.5 text-xs font-black uppercase tracking-wider rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                      {link.badge}
                    </span>
                  )}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + navLinks.length * 0.1, duration: 0.5 }}
              className="mt-8 border-t border-white/10 pt-8"
            >
              {user ? (
                <div className="flex flex-col gap-4">
                  <span className="text-xl font-medium text-[var(--manzar-text-muted)]">
                    Welcome, {user.name}
                  </span>
                  <div className="flex gap-4">
                    {user.role === 'ADMIN' ? (
                      <Link href="/admin" onClick={onClose} className="w-full">
                        <Button className="w-full">Admin Panel</Button>
                      </Link>
                    ) : (
                      <Link href="/dashboard" onClick={onClose} className="w-full">
                        <Button className="w-full">Dashboard</Button>
                      </Link>
                    )}
                  </div>
                </div>
              ) : (
                <Link href="/login" onClick={onClose}>
                  <Button size="lg" variant="outline" className="w-full text-base border-amber-400/30 text-amber-300 hover:bg-amber-400/10">
                    🛡️ Admin Portal
                  </Button>
                </Link>
              )}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center gap-6 pb-6"
          >
            {/* Social Links Placeholders */}
            {['Instagram', 'Twitter', 'YouTube'].map((social) => (
              <a key={social} href="#" className="text-sm text-[var(--manzar-text-muted)] hover:text-[var(--manzar-text)]">
                {social}
              </a>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
