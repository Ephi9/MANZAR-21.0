'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Flame, ShieldCheck, Ticket } from 'lucide-react';

export function MerchTicker() {
  const announcements = [
    { text: 'MANZAR 21.0 OFFICIAL DROP', icon: Flame },
    { text: 'PRE-ORDER ONLINE · FESTIVAL PICKUP AT ICT MUMBAI LOUNGE', icon: ShieldCheck },
    { text: 'USE CODE: MANZAR10 FOR EXTRA 10% OFF', icon: Ticket },
    { text: 'FREE COLLECTIBLE STICKER PACK WITH EVERY DROP', icon: Sparkles },
    { text: 'LIMITED 500 PIECE COMMEMORATIVE RUN', icon: Flame },
  ];

  return (
    <div
      role="region"
      aria-label="Festival merchandise announcement"
      className="relative w-full overflow-hidden border-y border-white/10 bg-gradient-to-r from-orange-500/15 via-amber-500/10 to-orange-500/15 py-2.5 backdrop-blur-md"
    >
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap text-xs font-mono font-semibold uppercase tracking-wider text-amber-200/90"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 25 }}
      >
        {[...announcements, ...announcements].map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="inline-flex items-center gap-2">
              <Icon className="h-3.5 w-3.5 text-orange-400" />
              <span>{item.text}</span>
              <span className="text-white/30">✦</span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default MerchTicker;
