import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black pt-16 pb-8 overflow-hidden text-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-4">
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

            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              The premier annual cultural festival of ICT Mumbai. Where moments become memories through sound, motion, fashion, and social action.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/manzarict/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (@manzarict)"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-pink-500/50 hover:bg-pink-500/10 text-slate-400 hover:text-pink-400 flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg group cursor-pointer"
              >
                <Instagram className="w-5 h-5 transition-transform group-hover:scale-110" />
              </a>
              <a
                href="https://www.linkedin.com/company/manzar-ict/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (MANZAR ICT)"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-sky-500/50 hover:bg-sky-500/10 text-slate-400 hover:text-sky-400 flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg group cursor-pointer"
              >
                <Linkedin className="w-5 h-5 transition-transform group-hover:scale-110" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider font-mono text-amber-400">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {['Events', 'Awaaz', 'Schedule', 'Gallery', 'About'].map((link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase()}`}
                    className="hover:text-white transition-colors"
                  >
                    {link === 'Awaaz' ? 'Awaaz (CSR)' : link}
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
          
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider font-mono text-amber-400">
              Festival Venue
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Institute of Chemical Technology, Nathalal Parekh Marg, Matunga East, Mumbai, Maharashtra 400019
            </p>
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
