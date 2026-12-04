'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';
import type { EventCoordinatorContact } from '@/features/events/types';
import { MANZAR_SECRETARIES } from '@/features/events/constants';
import { SectionEntrance } from '@/components/animations/AaaMotionPrimitives';

export function Footer({ eventContacts }: { eventContacts?: EventCoordinatorContact[] | null }) {
  const pathname = usePathname();

  const heads = eventContacts?.filter(contact => contact.name && (contact.phone || contact.email) && !MANZAR_SECRETARIES.some(secretary => secretary.name === contact.name)) ?? [];
  const contacts = heads.length ? heads : MANZAR_SECRETARIES;
  if (pathname.startsWith('/events/') && eventContacts === undefined) return null;

  // Hide footer on full-screen canvas experiences
  if (pathname === '/gallery' || pathname === '/schedule' || pathname === '/awaaz' || pathname === '/awwaz' || pathname === '/merch') {
    return null;
  }

  return (
    <footer className="relative border-t border-white/8 bg-[#070709] pt-14 pb-10 overflow-hidden text-white cv-defer-footer">
      {/* Subtle warm white ambient highlight + radar sweep beam at top edge */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-px bg-linear-to-r from-transparent via-[#F5EDE0]/20 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 w-1/3 h-[1.5px] bg-linear-to-r from-transparent via-[#F5EDE0]/55 to-transparent pointer-events-none animate-radar-beam" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 mb-12">
          
          {/* Brand & Purpose (Full width on mobile/tablet, 4 cols on lg) */}
          <SectionEntrance variant="terminal-boot" delay={0.02} className="col-span-2 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 shrink-0 bg-white/3">
                <Image
                  src="/manzar-logo.png"
                  alt="MANZAR 21.0 Logo"
                  fill
                  sizes="40px"
                  loading="eager"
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
                className="w-8 h-8 rounded-full bg-white/4 border border-white/8 hover:border-white/20 hover:bg-white/8 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/company/manzarict/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (MANZAR ICT)"
                className="w-8 h-8 rounded-full bg-white/4 border border-white/8 hover:border-white/20 hover:bg-white/8 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </SectionEntrance>
          
          {/* Quick Navigation (Left column on mobile, 2 cols on lg) */}
          <SectionEntrance variant="terminal-boot" delay={0.1} className="col-span-1 lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs text-zinc-400">
              {[
                { name: 'Events', href: '/events' },
                { name: 'Schedule', href: '/schedule' },
                { name: 'Archive', href: '/archive' },
                { name: 'Gallery', href: '/gallery' },
                { name: 'About', href: '/about' },
                { name: 'AWAAZ (CSR)', href: '/awaaz' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-white hover:translate-x-1 transition-all duration-150 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </SectionEntrance>
          
          {/* Secretaries Desk (Right column on mobile, 3 cols on lg) */}
          <SectionEntrance variant="terminal-boot" delay={0.18} className="col-span-1 lg:col-span-3 min-w-0">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-4">
              {heads.length ? 'Event heads' : 'Secretaries Desk'}
            </h3>
            <div className="space-y-3.5 text-xs text-zinc-400">
              {contacts.map(contact => (
                <div key={contact.name} className="space-y-1">
                  <p className="font-medium text-zinc-200">{contact.name}</p>
                  {contact.phone && <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-1.5 text-xs hover:text-white"><Phone size={12} aria-hidden="true" />{contact.displayPhone || contact.phone}</a>}
                  {contact.email && !MANZAR_SECRETARIES.some(secretary => secretary.email === contact.email) && <a href={`mailto:${contact.email}`} className="block break-all hover:text-white">{contact.email}</a>}
                </div>
              ))}

              {/* Secretariat Email */}
              <div className="pt-1 flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 min-w-0">
                <Mail className="w-3 h-3 text-zinc-500 shrink-0" />
                <a
                  href="mailto:manzarsecretary.ta@ictmumbai.edu.in"
                  className="hover:text-white transition-colors truncate block min-w-0"
                  title="manzarsecretary.ta@ictmumbai.edu.in"
                >
                  manzarsecretary.ta@ictmumbai.edu.in
                </a>
              </div>
            </div>
          </SectionEntrance>

          {/* Festival Venue (Full width on mobile/tablet, 3 cols on lg) */}
          <SectionEntrance variant="terminal-boot" delay={0.26} className="col-span-2 lg:col-span-3">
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
            </div>
          </SectionEntrance>
        </div>
        
        {/* Sub-footer Copyright & Tagline */}
        <div className="border-t border-white/6 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-3">
          <p>© 2026 MANZAR 21.0 • Technological Association (TA), Institute of Chemical Technology Mumbai.</p>
          <p className="font-mono text-zinc-600">
            Technological Association, ICT Mumbai.
          </p>
        </div>
      </div>
    </footer>
  );
}
