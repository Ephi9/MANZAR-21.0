'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  const pathname = usePathname();

  // Hide footer on full-screen canvas experiences
  if (pathname === '/gallery' || pathname === '/schedule' || pathname === '/awaaz' || pathname === '/awwaz') {
    return null;
  }

  return (
    <footer className="relative border-t border-white/10 bg-black pt-16 pb-8 overflow-hidden text-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">
          {/* Brand & Socials */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-amber-400/40 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                <Image
                  src="/manzar-logo.png"
                  alt="MANZAR 21.0 Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight text-white font-heading">
                  MANZAR <span className="text-amber-400">21.0</span>
                </h2>
                <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400">
                  Institute of Chemical Technology, Mumbai
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              The premier annual cultural festival of ICT Mumbai. Where moments become memories through sound, motion, fashion, and social action.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/manzarict/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (@manzarict)"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:border-pink-500/50 hover:bg-pink-500/10 text-slate-400 hover:text-pink-400 flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg group cursor-pointer"
              >
                <Instagram className="w-4 h-4 transition-transform group-hover:scale-110" />
              </a>
              <a
                href="https://www.linkedin.com/company/manzarict/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (MANZAR ICT)"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:border-sky-500/50 hover:bg-sky-500/10 text-slate-400 hover:text-sky-400 flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg group cursor-pointer"
              >
                <Linkedin className="w-4 h-4 transition-transform group-hover:scale-110" />
              </a>
            </div>
          </div>
          
          {/* Quick Navigation */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider font-mono text-amber-400">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400 font-medium">
              {[
                { name: 'Events', href: '/events' },
                { name: 'Schedule', href: '/schedule' },
                { name: 'Gallery', href: '/gallery' },
                { name: 'About', href: '/about' },
                { name: 'AWAAZ (CSR)', href: '/awaaz' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admin" className="text-slate-500 hover:text-slate-300 transition-colors text-xs">
                  Admin Portal &rarr;
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Secretariat Contacts */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider font-mono text-amber-400">
              Secretariat Desk
            </h3>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">Shreeya Giripunje</span>
                  <span className="text-[10px] font-mono text-amber-400 uppercase">Secretary</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300 font-mono">
                  <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <a href="tel:9699270554" className="hover:text-amber-400 transition-colors">
                    +91 96992 70554
                  </a>
                </div>
              </div>

              <div className="space-y-1 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">Arnav Gupta</span>
                  <span className="text-[10px] font-mono text-amber-400 uppercase">Secretary</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300 font-mono">
                  <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <a href="tel:6006014704" className="hover:text-amber-400 transition-colors">
                    +91 60060 14704
                  </a>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center gap-1.5 font-mono text-[11px]">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a
                  href="mailto:manzarsecretary.ta@ictmumbai.edu.in"
                  className="hover:text-amber-400 transition-colors truncate text-slate-300"
                  title="manzarsecretary.ta@ictmumbai.edu.in"
                >
                  manzarsecretary.ta@ictmumbai.edu.in
                </a>
              </div>
            </div>
          </div>

          {/* Festival Venue */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider font-mono text-amber-400">
              Festival Venue
            </h3>
            <div className="space-y-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Institute of Chemical Technology, Nathalal Parekh Marg, Matunga East, Mumbai, Maharashtra 400019
                </span>
              </div>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Dates: TBA (Schedule Coming Soon)
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 MANZAR 21.0 • Technological Association (TA), Institute of Chemical Technology Mumbai.</p>
          <p className="font-mono text-[11px] text-slate-600">
            Crafted for an immersive festival experience.
          </p>
        </div>
      </div>
    </footer>
  );
}
