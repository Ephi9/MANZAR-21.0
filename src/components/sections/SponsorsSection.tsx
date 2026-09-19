'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Sponsor {
  name: string;
  category: string;
  badgeColor: string;
  accentGradient: string;
  logo: React.ReactNode;
}

const SPONSORS: Sponsor[] = [
  {
    name: 'Dublin Square',
    category: 'Venue & Arena Partner',
    badgeColor: '#10b981',
    accentGradient: 'from-emerald-500/20 via-emerald-400/5 to-transparent',
    logo: (
      <svg viewBox="0 0 240 60" className="h-10 w-auto fill-current">
        <rect x="2" y="10" width="40" height="40" rx="8" fill="none" stroke="#10b981" strokeWidth="3" />
        <rect x="10" y="18" width="24" height="24" rx="4" fill="#10b981" fillOpacity="0.2" stroke="#34d399" strokeWidth="2" />
        <text x="54" y="32" fill="#ffffff" fontFamily="var(--font-heading)" fontSize="20" fontWeight="800" letterSpacing="1">DUBLIN</text>
        <text x="54" y="47" fill="#10b981" fontFamily="var(--font-heading)" fontSize="13" fontWeight="600" letterSpacing="4">SQUARE</text>
      </svg>
    ),
  },
  {
    name: 'Phoenix Marketcity',
    category: 'Official Mall Partner',
    badgeColor: '#f43f5e',
    accentGradient: 'from-rose-500/20 via-rose-400/5 to-transparent',
    logo: (
      <svg viewBox="0 0 260 60" className="h-10 w-auto fill-current">
        <path d="M22 10 C12 20, 10 35, 22 48 C28 40, 28 32, 22 28 C28 26, 32 20, 22 10 Z" fill="#f43f5e" />
        <path d="M30 18 C36 26, 34 36, 26 44 C34 40, 38 30, 30 18 Z" fill="#fb7185" />
        <text x="52" y="30" fill="#ffffff" fontFamily="var(--font-heading)" fontSize="18" fontWeight="800" letterSpacing="1.5">PHOENIX</text>
        <text x="52" y="46" fill="#f43f5e" fontFamily="var(--font-heading)" fontSize="11" fontWeight="700" letterSpacing="3">MARKETCITY</text>
      </svg>
    ),
  },
  {
    name: 'Krafton',
    category: 'Gaming & Esports Partner',
    badgeColor: '#f59e0b',
    accentGradient: 'from-amber-500/20 via-amber-400/5 to-transparent',
    logo: (
      <svg viewBox="0 0 220 60" className="h-10 w-auto fill-current">
        <path d="M8 12 L22 12 L38 32 L22 50 L8 50 L24 32 Z" fill="#f59e0b" />
        <text x="50" y="39" fill="#ffffff" fontFamily="var(--font-heading)" fontSize="24" fontWeight="900" letterSpacing="2.5">KRAFTON</text>
      </svg>
    ),
  },
  {
    name: 'Hell Energy',
    category: 'Energy Drink Partner',
    badgeColor: '#ef4444',
    accentGradient: 'from-red-500/20 via-red-400/5 to-transparent',
    logo: (
      <svg viewBox="0 0 220 60" className="h-10 w-auto fill-current">
        <polygon points="18,10 8,34 22,34 14,52 34,26 20,26" fill="#ef4444" />
        <text x="46" y="33" fill="#ffffff" fontFamily="var(--font-heading)" fontSize="22" fontWeight="900" letterSpacing="2">HELL</text>
        <text x="46" y="47" fill="#ef4444" fontFamily="var(--font-heading)" fontSize="12" fontWeight="800" letterSpacing="3.5">ENERGY</text>
      </svg>
    ),
  },
  {
    name: 'Kreative Keeda',
    category: 'Creative & Talent Partner',
    badgeColor: '#8b5cf6',
    accentGradient: 'from-purple-500/20 via-purple-400/5 to-transparent',
    logo: (
      <svg viewBox="0 0 250 60" className="h-10 w-auto fill-current">
        <circle cx="22" cy="30" r="16" fill="none" stroke="#8b5cf6" strokeWidth="2.5" />
        <circle cx="17" cy="26" r="3" fill="#a78bfa" />
        <circle cx="27" cy="26" r="3" fill="#a78bfa" />
        <path d="M16 35 Q22 40 28 35" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
        <text x="50" y="31" fill="#ffffff" fontFamily="var(--font-heading)" fontSize="18" fontWeight="800" letterSpacing="1">KREATIVE</text>
        <text x="50" y="46" fill="#a78bfa" fontFamily="var(--font-heading)" fontSize="12" fontWeight="700" letterSpacing="3">KEEDA</text>
      </svg>
    ),
  },
  {
    name: 'Sohrai Beauty',
    category: 'Glamour & Beauty Partner',
    badgeColor: '#ec4899',
    accentGradient: 'from-pink-500/20 via-pink-400/5 to-transparent',
    logo: (
      <svg viewBox="0 0 240 60" className="h-10 w-auto fill-current">
        <path d="M20 12 Q28 24 20 36 Q12 24 20 12 Z" fill="#ec4899" fillOpacity="0.7" />
        <path d="M20 24 Q32 32 20 44 Q8 32 20 24 Z" fill="#f472b6" fillOpacity="0.5" />
        <text x="48" y="32" fill="#ffffff" fontFamily="var(--font-heading)" fontSize="20" fontWeight="800" letterSpacing="1.5">SOHRAI</text>
        <text x="48" y="47" fill="#ec4899" fontFamily="var(--font-heading)" fontSize="11" fontWeight="600" letterSpacing="3">BEAUTY</text>
      </svg>
    ),
  },
];

export function SponsorsSection() {
  return (
    <section className="py-24 overflow-hidden bg-black text-white relative">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-amber-400 border border-amber-400/30 px-3.5 py-1 rounded-full bg-amber-400/10">
            Powered By Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-4 font-heading">
            OFFICIAL FESTIVAL SPONSORS
          </h2>
          <p className="text-sm text-slate-400 mt-3">
            Proudly partnering with global leaders, entertainment giants, and creative visionaries for MANZAR 21.0.
          </p>
        </div>

        {/* Dynamic Sponsor Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {SPONSORS.map((sponsor) => (
            <motion.div
              key={sponsor.name}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="relative p-7 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl hover:border-white/25 transition-all overflow-hidden group shadow-lg"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${sponsor.accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10 flex flex-col justify-between h-36">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
                    style={{
                      borderColor: `${sponsor.badgeColor}40`,
                      backgroundColor: `${sponsor.badgeColor}15`,
                      color: sponsor.badgeColor,
                    }}
                  >
                    {sponsor.category}
                  </span>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: sponsor.badgeColor }} />
                </div>

                <div className="py-2 flex items-center justify-center">
                  {sponsor.logo}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px] text-slate-400 font-mono">
                  <span>MANZAR 21.0</span>
                  <span className="group-hover:text-white transition-colors">Official Partner &rarr;</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Marquee ticker for infinite banner */}
        <div className="mt-16 pt-10 border-t border-white/10 overflow-hidden relative">
          <div className="flex w-max animate-marquee space-x-12 whitespace-nowrap">
            {[...SPONSORS, ...SPONSORS].map((sponsor, idx) => (
              <div
                key={`${sponsor.name}-marquee-${idx}`}
                className="flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sponsor.badgeColor }} />
                <span>{sponsor.name}</span>
                <span className="text-[10px] text-slate-500">|</span>
                <span className="text-[10px] text-slate-400">{sponsor.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

