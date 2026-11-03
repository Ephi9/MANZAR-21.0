'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Flame, ShieldCheck } from 'lucide-react';

export function MerchTicker() {
  const announcements = [
    { text: 'MANZAR 21.0 OFFICIAL DROP', icon: Flame },
    { text: 'PRE-ORDER ONLINE · PICKUP AT ICT OR PORTER BY YOURSELF', icon: ShieldCheck },
    { text: 'LIMITED 500 PIECE COMMEMORATIVE RUN', icon: Flame },
  ];

  return (
    <div
      role="region"
      aria-label="Festival merchandise announcement"
      className="relative w-full overflow-hidden border-y border-zinc-200 bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-orange-500/10 py-2.5 backdrop-blur-md"
    >
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap text-xs font-mono font-semibold uppercase tracking-wider text-zinc-800"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 25 }}
      >
        {[...announcements, ...announcements].map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="inline-flex items-center gap-2">
              <Icon className="h-3.5 w-3.5 text-orange-600" />
              <span>{item.text}</span>
              <span className="text-zinc-400">✦</span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default MerchTicker;
