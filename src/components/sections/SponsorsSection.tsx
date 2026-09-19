'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Sponsor {
  name: string;
  category: string;
  badgeColor: string;
  accentGradient: string;
  image?: string;
  logo?: React.ReactNode;
  invertOnDark?: boolean;
}

const SPONSORS: Sponsor[] = [
  {
    name: 'Phoenix Marketcity',
    category: 'Official Mall Partner',
    badgeColor: '#f43f5e',
    accentGradient: 'from-rose-500/20 via-rose-400/5 to-transparent',
    image: '/sponsors/phoenix-marketcity.png',
  },
  {
    name: 'Hell Energy',
    category: 'Energy Drink Partner',
    badgeColor: '#ef4444',
    accentGradient: 'from-red-500/20 via-red-400/5 to-transparent',
    image: '/sponsors/hell-energy.png',
  },
  {
    name: 'Krafton',
    category: 'Gaming & Esports Partner',
    badgeColor: '#f59e0b',
    accentGradient: 'from-amber-500/20 via-amber-400/5 to-transparent',
    image: '/sponsors/krafton.png',
  },
  {
    name: 'Kreative Keeda',
    category: 'Creative & Talent Partner',
    badgeColor: '#84cc16',
    accentGradient: 'from-lime-500/20 via-lime-400/5 to-transparent',
    image: '/sponsors/kreative-keeda.png',
    invertOnDark: false,
  },
  {
    name: 'Dublin Square',
    category: 'Venue & Arena Partner',
    badgeColor: '#10b981',
    accentGradient: 'from-emerald-500/20 via-emerald-400/5 to-transparent',
    logo: (
      <div className="flex flex-col items-center justify-center">
        <span className="font-heading font-black text-2xl tracking-wider text-white">
          DUBLIN <span className="text-emerald-400">SQUARE</span>
        </span>
        <span className="text-[9px] font-mono tracking-[0.25em] text-emerald-300 uppercase mt-0.5">
          Phoenix Marketcity Kurla
        </span>
      </div>
    ),
  },
  {
    name: 'Sohrai Beauty',
    category: 'Glamour & Beauty Partner',
    badgeColor: '#ec4899',
    accentGradient: 'from-pink-500/20 via-pink-400/5 to-transparent',
    logo: (
      <div className="flex flex-col items-center justify-center">
        <span className="font-heading font-black text-2xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-amber-200">
          SOHRAI
        </span>
        <span className="text-[10px] font-mono tracking-[0.3em] text-pink-300 uppercase mt-0.5">
          BEAUTY
        </span>
      </div>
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

                <div className="py-2 flex items-center justify-center h-16 w-full">
                  {sponsor.image ? (
                    <div className="relative h-14 w-full flex items-center justify-center">
                      <img
                        src={sponsor.image}
                        alt={`${sponsor.name} Official Logo`}
                        className={`max-h-14 max-w-[200px] object-contain drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)] group-hover:scale-105 transition-transform duration-300 ${
                          sponsor.name === 'Kreative Keeda' ? 'bg-white rounded-lg p-1.5 shadow-md' : ''
                        }`}
                      />
                    </div>
                  ) : (
                    sponsor.logo
                  )}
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

