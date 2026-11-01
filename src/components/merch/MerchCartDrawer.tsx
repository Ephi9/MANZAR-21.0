'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Trash2,
  ShoppingBag,
  ShieldCheck,
  Ticket,
  Check,
  ArrowRight,
  Sparkles,
  Copy,
  Printer,
  Gift,
} from 'lucide-react';
import { MerchProduct } from '@/data/merch-data';

export interface CartItem {
  product: MerchProduct;
  size: string;
  quantity: number;
}

export interface ReservationPassData {
  passId: string;
  items: CartItem[];
  subtotal: number;
  comboDiscount: number;
  couponDiscount: number;
  appliedCoupon: string | null;
  total: number;
  name: string;
  roll: string;
  email: string;
  phone: string;
  pickupDay: string;
  timestamp: string;
}

interface MerchCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, size: string, quantity: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
}

export function MerchCartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: MerchCartDrawerProps) {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [copiedPassId, setCopiedPassId] = useState(false);

  // Reservation checkout form state
  const [formData, setFormData] = useState({
    name: '',
    roll: '',
    email: '',
    phone: '',
    pickupDay: 'Day 1 (Feb 12) - Opening Ceremony',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reservationPass, setReservationPass] = useState<ReservationPassData | null>(null);

  // Keyboard Escape listener & document body scroll locking
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Load existing active pass from localStorage on client
  useEffect(() => {
    try {
      const savedPass = localStorage.getItem('manzar_merch_pass');
      if (savedPass) {
        setReservationPass(JSON.parse(savedPass));
      }
    } catch {
      // Storage unavailable in incognito or restricted mode
    }
  }, []);

  // 1. Calculate Subtotal
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // 2. Automatic Festival Power Pack Combo Discount (Hoodie + Tee pair = -₹149 each)
  const hoodieCount = items
    .filter((it) => it.product.category === 'hoodies')
    .reduce((sum, it) => sum + it.quantity, 0);
  const teeCount = items
    .filter((it) => it.product.category === 'tees')
    .reduce((sum, it) => sum + it.quantity, 0);
  const comboCount = Math.min(hoodieCount, teeCount);
  const comboDiscount = comboCount * 149;

  // 3. Coupon Discount calculation
  let couponDiscount = 0;
  if (appliedCoupon === 'MANZAR10') {
    couponDiscount = Math.round((subtotal - comboDiscount) * 0.1);
  } else if (appliedCoupon === 'ICTIAN') {
    // 15% Student Special discount
    couponDiscount = Math.round((subtotal - comboDiscount) * 0.15);
  } else if (appliedCoupon === 'FESTIVAL50') {
    couponDiscount = Math.min(50, subtotal - comboDiscount);
  }

  // 4. Final payable at counter
  const finalTotal = Math.max(0, subtotal - comboDiscount - couponDiscount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    const code = couponInput.trim().toUpperCase();
    if (code === 'MANZAR10' || code === 'ICTIAN' || code === 'FESTIVAL50') {
      setAppliedCoupon(code);
      setCouponInput('');
    } else {
      setCouponError('Invalid code. Try MANZAR10, ICTIAN, or FESTIVAL50');
    }
  };

  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const generatedId = `MNZ-21-${Math.floor(10000 + Math.random() * 90000)}`;
      const passData: ReservationPassData = {
        passId: generatedId,
        items: [...items],
        subtotal,
        comboDiscount,
        couponDiscount,
        appliedCoupon,
        total: finalTotal,
        name: formData.name,
        roll: formData.roll,
        email: formData.email,
        phone: formData.phone,
        pickupDay: formData.pickupDay,
        timestamp: new Date().toLocaleDateString('en-IN', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };

      setReservationPass(passData);
      try {
        localStorage.setItem('manzar_merch_pass', JSON.stringify(passData));
      } catch {}

      setIsSubmitting(false);
      onClearCart();
    }, 750);
  };

  const handleCopyPassId = () => {
    if (!reservationPass) return;
    navigator.clipboard.writeText(reservationPass.passId);
    setCopiedPassId(true);
    setTimeout(() => setCopiedPassId(false), 2000);
  };

  const handleClearPass = () => {
    setReservationPass(null);
    try {
      localStorage.removeItem('manzar_merch_pass');
    } catch {}
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Festival Merchandise Bag"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#0f1118] border-l border-white/10 text-white shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 p-5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-orange-400" />
                <h3 className="text-lg font-bold font-heading text-white">Festival Merch Bag</h3>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs font-mono font-bold text-zinc-300">
                  {items.reduce((acc, i) => acc + i.quantity, 0)}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex items-center gap-1 rounded-full p-2 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span className="text-xs font-mono">Close</span>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            {reservationPass ? (
              /* Success Digital Pass Card */
              <div className="flex-1 p-5 pb-8 space-y-5 flex flex-col justify-between text-center overflow-y-auto overscroll-contain">
                <div className="space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                    <Check className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">
                      Priority Vault Reserved
                    </span>
                    <h4 className="text-2xl font-bold font-heading text-white mt-1">
                      Ready For Fest Pickup!
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">
                      Hey <strong className="text-white">{reservationPass.name}</strong>, your drop
                      is allocated at the ICT Mumbai Merch Lounge.
                    </p>
                  </div>

                  {/* Digital Ticket Pass Card */}
                  <div className="relative rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-black/80 p-5 text-left font-mono text-xs shadow-inner space-y-3">
                    {/* Header with Copy Action */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div>
                        <span className="text-[10px] text-zinc-400 block">OFFICIAL PASS ID</span>
                        <span className="font-bold text-base text-orange-400 tracking-wider">
                          {reservationPass.passId}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyPassId}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        {copiedPassId ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400 font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy ID</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Student Info */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-zinc-300 pb-2 border-b border-white/5">
                      <div>
                        <span className="text-[10px] text-zinc-500 block">STUDENT / ROLL:</span>
                        <span className="font-bold truncate block">{reservationPass.roll}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 block">PICKUP WINDOW:</span>
                        <span className="font-bold truncate block">
                          {reservationPass.pickupDay}
                        </span>
                      </div>
                    </div>

                    {/* Reserved Pieces */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-zinc-400 block font-bold">
                        RESERVED ALLOCATION:
                      </span>
                      {reservationPass.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between text-zinc-200 text-[11px]">
                          <span className="truncate max-w-[210px]">
                            {it.product.name} (Size {it.size}) × {it.quantity}
                          </span>
                          <span className="font-bold">₹{it.product.price * it.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Discounts summary on pass */}
                    {reservationPass.comboDiscount > 0 && (
                      <div className="flex justify-between text-emerald-400 text-[11px]">
                        <span>Combo Power Pack Savings:</span>
                        <span>-₹{reservationPass.comboDiscount}</span>
                      </div>
                    )}
                    {reservationPass.couponDiscount > 0 && (
                      <div className="flex justify-between text-emerald-400 text-[11px]">
                        <span>Coupon ({reservationPass.appliedCoupon}):</span>
                        <span>-₹{reservationPass.couponDiscount}</span>
                      </div>
                    )}

                    {/* Total */}
                    <div className="pt-2 border-t border-white/10 flex justify-between items-baseline">
                      <span className="text-[11px] text-zinc-400">TOTAL ORDER AMOUNT:</span>
                      <span className="text-xl font-bold text-white font-mono">
                        ₹{reservationPass.total}
                      </span>
                    </div>

                    {/* Stylized Barcode Graphic */}
                    <div className="mt-2 pt-3 border-t border-dashed border-white/15 text-center">
                      <div className="flex justify-center gap-1 h-8 items-end opacity-75">
                        {[
                          14, 26, 18, 32, 14, 28, 20, 32, 10, 26, 18, 28, 14, 30, 22, 16, 28, 24,
                        ].map((h, i) => (
                          <div key={i} className="w-1 bg-white" style={{ height: `${h}px` }} />
                        ))}
                      </div>
                      <span className="text-[9px] text-zinc-500 tracking-widest block mt-1.5">
                        DESK BARCODE · ICT MUMBAI MAIN FOYER
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/2 p-3 text-left text-[11px] text-zinc-400 space-y-1 font-mono">
                    <p>📍 Collection Desk: MANZAR Lounge, Main Foyer, ICT Mumbai</p>
                    <p>✅ Order Confirmed: Present this digital pass at the counter to collect your pieces</p>
                    <p>🎁 Free stickers & pin pack included in your parcel</p>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="flex-1 py-2.5 rounded-xl border border-white/15 bg-white/5 text-zinc-200 font-bold text-xs font-mono uppercase tracking-wider hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Pass</span>
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 py-2.5 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleClearPass}
                    className="text-[10px] text-zinc-500 hover:text-red-400 font-mono transition-colors"
                  >
                    Cancel / Clear Active Reservation
                  </button>
                </div>
              </div>
            ) : items.length === 0 ? (
              /* Empty State */
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="h-16 w-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500 mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white">Your bag is empty</h4>
                <p className="text-xs text-zinc-400 mt-1 max-w-xs leading-relaxed">
                  Explore our 3 exclusive festival streetwear drops and reserve your piece before
                  the limited allocation fills up.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-5 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-black hover:bg-zinc-200 transition-all cursor-pointer"
                >
                  Explore Drops
                </button>
              </div>
            ) : (
              /* Items & Checkout Form */
              <div className="flex-1 p-5 pb-8 space-y-5 overflow-y-auto overscroll-contain">
                {/* Item List */}
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/2 p-3"
                    >
                      {/* Image Thumbnail */}
                      <div className="relative h-16 w-14 shrink-0 rounded-lg border border-white/10 bg-black/40 overflow-hidden flex items-center justify-center">
                        <Image
                          src={item.product.images.front}
                          alt={item.product.name}
                          fill
                          sizes="60px"
                          className="object-contain p-1"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">
                          {item.product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px] font-mono text-zinc-400">
                          <span className="rounded bg-white/10 px-1.5 py-0.2 text-white">
                            Size {item.size}
                          </span>
                          <span>₹{item.product.price}</span>
                        </div>

                        {/* Quantity adjust */}
                        <div className="flex items-center gap-2 mt-2 font-mono text-xs">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                item.size,
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            aria-label={`Decrease quantity of ${item.product.name}`}
                            className="h-6 w-6 rounded bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-white/10 cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-5 text-center text-white">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                item.size,
                                Math.min(5, item.quantity + 1)
                              )
                            }
                            aria-label={`Increase quantity of ${item.product.name}`}
                            className="h-6 w-6 rounded bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-white/10 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.name} size ${item.size} from bag`}
                        className="p-2 text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Promo Code Input */}
                <div className="pt-2">
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Ticket className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Try: MANZAR10 or ICTIAN"
                        aria-label="Coupon Code"
                        className="w-full pl-9 pr-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs font-mono uppercase text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-xs font-mono font-bold hover:bg-white/20 transition-all cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                  {couponError && (
                    <p className="text-[11px] font-mono text-red-400 mt-1">{couponError}</p>
                  )}
                  {appliedCoupon && (
                    <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-3 py-1.5 text-xs font-mono text-emerald-400">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>
                          {appliedCoupon === 'MANZAR10' && "Code 'MANZAR10' Applied (10% Off)!"}
                          {appliedCoupon === 'ICTIAN' &&
                            "Code 'ICTIAN' Applied (15% Student Special)!"}
                          {appliedCoupon === 'FESTIVAL50' &&
                            "Code 'FESTIVAL50' Applied (₹50 Flat Off)!"}
                          wa{' '}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAppliedCoupon(null)}
                        aria-label="Remove coupon"
                        className="text-zinc-400 hover:text-white cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="rounded-xl border border-white/10 bg-white/2 p-4 font-mono text-xs space-y-2">
                  <div className="flex justify-between text-zinc-400">
                    <span>Subtotal</span>
                    <span className="text-white">₹{subtotal}</span>
                  </div>

                  {/* Bundle combo discount row */}
                  {comboDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <Gift className="w-3.5 h-3.5" />
                        Festival Combo Pack ({comboCount}× Pair)
                      </span>
                      <span>-₹{comboDiscount}</span>
                    </div>
                  )}

                  {/* Coupon discount row */}
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span>Promo Discount ({appliedCoupon})</span>
                      <span>-₹{couponDiscount}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-zinc-400">
                    <span>ICT Mumbai Merch Desk Pickup</span>
                    <span className="text-emerald-400 font-bold">FREE (₹0)</span>
                  </div>

                  <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-bold text-white">
                    <span>Total Order Amount</span>
                    <span className="text-orange-400 text-base">₹{finalTotal}</span>
                  </div>
                </div>

                {/* 1-Step Fast Reservation Form */}
                <form onSubmit={handleConfirmReservation} className="space-y-3 pt-2">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-300 font-bold">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Pre-Order & Festival Pickup Registration</span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Aryan Sharma"
                      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-xs focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                        Roll No / College *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.roll}
                        onChange={(e) => setFormData({ ...formData, roll: e.target.value })}
                        placeholder="22CHEM045 or College"
                        className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-xs focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                        WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-xs focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="student@ictmumbai.edu.in"
                      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-xs focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                      Preferred Pickup Day
                    </label>
                    <select
                      value={formData.pickupDay}
                      onChange={(e) => setFormData({ ...formData, pickupDay: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-orange-500 cursor-pointer"
                    >
                      <option value="Day 1 (Feb 12) - Opening Ceremony">
                        Day 1 (Feb 12) - Opening Ceremony
                      </option>
                      <option value="Day 2 (Feb 13) - Competitions & Pro Nite">
                        Day 2 (Feb 13) - Competitions & Pro Nite
                      </option>
                      <option value="Day 3 (Feb 14) - Grand Finale">
                        Day 3 (Feb 14) - Grand Finale
                      </option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Processing Pre-Order...</span>
                    ) : (
                      <>
                        <span>Confirm Festival Reservation</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-center text-zinc-500 font-mono">
                    Secure Pre-Order · Collect with digital pass at ICT Mumbai Merch Lounge
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default MerchCartDrawer;
