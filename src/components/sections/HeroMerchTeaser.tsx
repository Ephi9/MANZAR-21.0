'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Eye, RefreshCw, ShoppingBag, ShieldCheck, Flame } from 'lucide-react';

interface MerchDropItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: string;
  frontImage: string;
  backImage: string;
  accentColor: string;
  accentBg: string;
  badge: string;
}

const MERCH_DROP_ITEMS: MerchDropItem[] = [
  {
    id: 'bone-tee',
    name: 'Resonance Bone',
    tagline: 'Rendezvous × Denim Polygon Graphic',
    category: '180 GSM Oversized Tee',
    price: 280,
    originalPrice: 599,
    discount: '53% OFF',
    frontImage: '/assets/merchandise/white-rendezvous-front.png',
    backImage: '/assets/merchandise/white-rendezvous-back.png',
    accentColor: '#EFEBE2',
    accentBg: 'rgba(239, 235, 226, 0.15)',
    badge: 'BESTSELLER DROP',
  },
  {
    id: 'cc-graphic',
    name: 'Electric Noir',
    tagline: 'Leave The Noise Out × Narcissus',
    category: '180 GSM Boxy Graphic Tee',
    price: 280,
    originalPrice: 599,
    discount: '53% OFF',
    frontImage: '/assets/merchandise/black-noise-front.png',
    backImage: '/assets/merchandise/black-noise-back.png',
    accentColor: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.15)',
    badge: 'TRENDING DROP',
  },
  {
    id: 'black-tee-vague',
    name: 'Vague Prism',
    tagline: 'V A G U E × Surrealist Faceted Rock',
    category: '180 GSM Mineral Wash Tee',
    price: 280,
    originalPrice: 599,
    discount: '53% OFF',
    frontImage: '/assets/merchandise/black-vague-front.png',
    backImage: '/assets/merchandise/black-vague-back.png',
    accentColor: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.15)',
    badge: 'SURREALIST DROP',
  },
];

const LIVE_NOTIFICATIONS = [
  {
    icon: '🔥',
    title: 'Drop 01 Selling Fast',
    text: 'Tanvi K. (ICT Mumbai) reserved Resonance Bone (Size M)',
    time: '2m ago',
  },
  {
    icon: '⚡',
    title: 'High Demand Surge',
    text: '142 festival streetwear tees locked in the last 24h',
    time: 'Live',
  },
  {
    icon: '✨',
    title: 'Exclusive Pre-Order',
    text: 'Aryan S. (VJTI) reserved Electric Noir (Size L)',
    time: '5m ago',
  },
  {
    icon: '🎟️',
    title: 'Zero Queue Guarantee',
    text: 'Instant Digital Order Pass ID issued on UPI reservation',
    time: 'Verified',
  },
  {
    icon: '📦',
    title: 'Lounge Pickup Ready',
    text: 'Direct pickup at ICT Mumbai Main Arena or Porter delivery',
    time: 'Fest Day 1',
  },
];

export function HeroMerchTeaser() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isBackView, setIsBackView] = useState(false);
  const [notificationIndex, setNotificationIndex] = useState(0);

  const activeItem = MERCH_DROP_ITEMS[selectedIndex] || MERCH_DROP_ITEMS[0];

  // Rotate notifications every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setNotificationIndex((prev) => (prev + 1) % LIVE_NOTIFICATIONS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const activeNotification = LIVE_NOTIFICATIONS[notificationIndex];

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, rotateY: -18, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3, type: 'spring', stiffness: 180, damping: 20 }}
      className="relative w-full max-w-[390px] xl:max-w-[430px] select-none [perspective:1000px]"
    >
      {/* Ambient Outer Glow matching festival lighting */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-60 blur-3xl transition-colors duration-700 -z-10"
        style={{
          background: `radial-gradient(circle at 50% 40%, ${
            selectedIndex === 0
              ? 'rgba(244, 63, 94, 0.32)'
              : selectedIndex === 1
              ? 'rgba(245, 158, 11, 0.30)'
              : 'rgba(168, 85, 247, 0.28)'
          }, transparent 70%)`,
        }}
      />

      {/* Main Glassmorphic Showcase Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#141620]/90 via-[#0d0e14]/95 to-[#151218]/90 p-5 sm:p-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85),0_0_35px_rgba(244,63,94,0.15)] backdrop-blur-2xl transition-all duration-300 hover:border-white/25">
        {/* Subtle Specular Top Reflection */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

        {/* Card Header: Live Radar Pill + Discount Badge */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-mono font-semibold tracking-wider text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>MERCH DROP LIVE</span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-gradient-to-r from-amber-500/20 to-orange-500/20 px-2.5 py-1 text-[11px] font-mono font-bold tracking-wider text-amber-300">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>{activeItem.discount}</span>
          </div>
        </div>

        {/* Garment Selector Tabs (3 Official Pieces) */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/5 mb-3.5">
          {MERCH_DROP_ITEMS.map((item, idx) => {
            const isSelected = selectedIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedIndex(idx);
                }}
                className={`relative px-2 py-1.5 rounded-lg text-[11px] font-mono font-semibold tracking-tight transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'text-white bg-white/10 shadow-sm border border-white/20'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <div className="truncate">{item.name.split(' ')[0]}</div>
                {isSelected && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 rounded-lg border border-amber-400/40 pointer-events-none"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Center Stage: Interactive Garment Viewport */}
        <div className="relative w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-b from-white/[0.03] to-black/40 border border-white/5 flex items-center justify-center overflow-hidden group">
          {/* Holographic HUD Scan Sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-amber-400/10 to-transparent animate-hud-scan z-20"
          />
          {/* Circular Stage Glow */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40 blur-2xl transition-colors duration-500"
            style={{
              background: `radial-gradient(circle, ${activeItem.accentColor}25 0%, transparent 65%)`,
            }}
          />

          {/* Garment Image with smooth crossfade between Front & Back */}
          <div className="relative w-full h-full p-2 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeItem.id}-${isBackView ? 'back' : 'front'}`}
                initial={{ opacity: 0, scale: 0.94, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -6 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="relative w-full h-full flex items-center justify-center"
              >
                <Image
                  src={isBackView ? activeItem.backImage : activeItem.frontImage}
                  alt={`${activeItem.name} ${isBackView ? 'Back Graphic' : 'Front'}`}
                  fill
                  sizes="(max-width: 768px) 300px, 420px"
                  className="object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Front / Back Interactive Flip Control */}
          <div className="absolute bottom-2.5 right-2.5 z-10">
            <button
              type="button"
              onClick={() => setIsBackView(!isBackView)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-black/90 text-white text-[10px] font-mono uppercase tracking-wider border border-white/20 hover:border-white/40 shadow-lg backdrop-blur-md transition-all active:scale-95 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3 text-amber-400" />
              <span>{isBackView ? 'View Front' : 'View Back Print'}</span>
            </button>
          </div>

          {/* View Indicator Badge */}
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 text-white/90 text-[10px] font-mono border border-white/10 backdrop-blur-md">
              <Eye className="w-2.5 h-2.5 text-zinc-400" />
              <span>{isBackView ? 'Back Artwork' : 'Front Crest'}</span>
            </span>
          </div>
        </div>

        {/* Product Details & Price Lock */}
        <div className="mt-3.5 space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <h3 className="font-heading font-extrabold text-base text-white tracking-tight">
                {activeItem.name}
              </h3>
              <p className="text-zinc-400 text-xs font-heading font-medium truncate max-w-[220px]">
                {activeItem.tagline}
              </p>
            </div>

            {/* Price block */}
            <div className="text-right shrink-0">
              <div className="flex items-baseline gap-1.5 justify-end">
                <span className="font-mono font-black text-xl text-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.35)]">
                  ₹{activeItem.price}
                </span>
                <span className="font-mono text-xs text-zinc-500 line-through">
                  ₹{activeItem.originalPrice}
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 block">
                Direct Pre-Order Price
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons: Pre-Order & 3D Rail */}
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2">
          <Link
            href="/merch"
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-black text-xs font-mono font-black uppercase tracking-wider shadow-[0_4px_20px_rgba(245,158,11,0.35)] hover:shadow-[0_6px_25px_rgba(245,158,11,0.50)] transition-all duration-200 active:scale-[0.98] group cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
            <span>Pre-Order Tee · ₹280</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/merch"
            title="Explore full 3D interactive clothing rail"
            className="inline-flex items-center justify-center p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 hover:border-white/25 transition-all text-xs font-mono active:scale-95 cursor-pointer"
          >
            <span className="text-[11px] font-semibold">Rail ↗</span>
          </Link>
        </div>
      </div>

      {/* Floating Dynamic Social Proof / Activity Notification Chip */}
      <div className="mt-3 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={notificationIndex}
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl px-3.5 py-2.5 shadow-lg flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-base shrink-0">{activeNotification.icon}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-heading font-bold text-white tracking-tight">
                    {activeNotification.title}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-zinc-500" />
                  <span className="text-[10px] font-mono text-zinc-400">
                    {activeNotification.time}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-zinc-300 truncate">
                  {activeNotification.text}
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function HeroMobileMerchPill() {
  return (
    <Link
      href="/merch"
      className="group relative flex items-center justify-between gap-3 w-full max-w-xl p-2.5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-transparent border border-amber-500/25 hover:border-amber-500/45 backdrop-blur-xl shadow-lg transition-all duration-300 active:scale-[0.98] overflow-hidden"
    >
      {/* Subtle Radar Sheen Sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-300/10 to-transparent animate-radar-beam"
      />
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
          <Flame className="w-3.5 h-3.5 animate-pulse" />
        </div>
        <div className="min-w-0 text-left">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-mono font-bold text-amber-300 uppercase tracking-wider">
              Merch Drop Live
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
              53% OFF
            </span>
          </div>
          <p className="text-[11px] text-zinc-300 truncate font-heading font-medium">
            3 Exclusive Streetwear Tees @ ₹280
          </p>
        </div>
      </div>
      <div className="shrink-0 flex items-center gap-1 text-[11px] font-mono font-bold text-amber-400 group-hover:translate-x-0.5 transition-transform pr-1">
        <span>Shop</span>
        <ArrowRight className="w-3 h-3" />
      </div>
    </Link>
  );
}

export default HeroMerchTeaser;

