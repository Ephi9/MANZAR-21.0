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
    <footer className="relative border-t border-white/[0.08] bg-[#070709] pt-14 pb-10 overflow-hidden text-white">
      {/* Subtle ambient gradient highlight at the top edge */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-amber-400/20 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          
          {/* Brand & Purpose (5 cols on lg) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 shrink-0 bg-white/[0.03]">
                <Image
                  src="/manzar-logo.png"
                  alt="MANZAR 21.0 Logo"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white font-heading leading-tight">
                  MANZAR <span className="text-amber-400">21.0</span>
                </h2>
                <p className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">
                  Institute of Chemical Technology, Mumbai
                </p>
              </div>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed max-w-sm font-normal">
              The premier annual cultural festival of ICT Mumbai. Where moments become memories through sound, motion, fashion, and social action.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://www.instagram.com/manzarict/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (@manzarict)"
                className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.08] text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/company/manzarict/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (MANZAR ICT)"
                className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.08] text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          
          {/* Quick Navigation (2 cols on lg) */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs text-zinc-400">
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
                    className="hover:text-white transition-colors duration-150 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/admin"
                  className="text-zinc-400 hover:text-zinc-200 transition-colors duration-150 inline-flex items-center gap-1"
                >
                  <span>Admin Portal</span>
                  <span className="text-[10px]">&rarr;</span>
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Secretariat Contacts (3 cols on lg) */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-4">
              Secretariat Desk
            </h3>
            <div className="space-y-3.5 text-xs text-zinc-400">
              {/* Shreeya Giripunje */}
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-zinc-200">Shreeya Giripunje</span>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-amber-400/90 bg-amber-400/[0.08] px-1.5 py-0.5 rounded border border-amber-400/15">
                    Secretary
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                  <Phone className="w-3 h-3 text-zinc-500 shrink-0" />
                  <a href="tel:9699270554" className="hover:text-white transition-colors">
                    +91 96992 70554
                  </a>
                </div>
              </div>

              {/* Arnav Gupta */}
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-zinc-200">Arnav Gupta</span>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-amber-400/90 bg-amber-400/[0.08] px-1.5 py-0.5 rounded border border-amber-400/15">
                    Secretary
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                  <Phone className="w-3 h-3 text-zinc-500 shrink-0" />
                  <a href="tel:6006014704" className="hover:text-white transition-colors">
                    +91 60060 14704
                  </a>
                </div>
              </div>

              {/* Secretariat Email */}
              <div className="pt-1 flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                <Mail className="w-3 h-3 text-zinc-500 shrink-0" />
                <a
                  href="mailto:manzarsecretary.ta@ictmumbai.edu.in"
                  className="hover:text-white transition-colors truncate"
                  title="manzarsecretary.ta@ictmumbai.edu.in"
                >
                  manzarsecretary.ta@ictmumbai.edu.in
                </a>
              </div>
            </div>
          </div>

          {/* Festival Venue (3 cols on lg) */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-4">
              Festival Venue
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-xs text-zinc-400 leading-relaxed">
                <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                <span>
                  Institute of Chemical Technology, Nathalal Parekh Marg, Matunga East, Mumbai, Maharashtra 400019
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-mono text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span>Dates: TBA (Schedule Coming Soon)</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sub-footer Copyright & Tagline */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-3">
          <p>© 2026 MANZAR 21.0 • Technological Association (TA), Institute of Chemical Technology Mumbai.</p>
          <p className="font-mono text-zinc-600">
            Crafted for an immersive festival experience.
          </p>
        </div>
      </div>
    </footer>
  );
}
