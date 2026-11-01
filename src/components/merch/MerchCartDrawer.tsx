'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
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
  Upload,
  QrCode,
  AlertCircle,
  Clock,
  Eye,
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
  paymentProofUrl?: string;
  transactionRef?: string;
  status?: string;
}

export interface MerchOrderRecord {
  id: string;
  orderNumber: string;
  userId?: string | null;
  customerName: string;
  customerRoll: string;
  customerPhone: string;
  customerEmail: string;
  pickupDay: string;
  items: CartItem[];
  subtotal: number | string;
  comboDiscount: number | string;
  couponDiscount: number | string;
  appliedCoupon?: string | null;
  totalAmount: number | string;
  status: 'PENDING' | 'VERIFIED' | 'COLLECTED' | 'CANCELLED';
  paymentProofUrl: string;
  transactionRef?: string | null;
  createdAt: string;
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
  // Tabs: 'bag' or 'my-orders'
  const [activeTab, setActiveTab] = useState<'bag' | 'my-orders'>('bag');

  // Logged-in user session state
  const [currentUser, setCurrentUser] = useState<{
    id: string;
    name: string;
    email: string;
    phone?: string;
    college?: string;
    role: string;
  } | null>(null);

  // Past user orders
  const [userOrders, setUserOrders] = useState<MerchOrderRecord[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupError, setLookupError] = useState<string | null>(null);

  // Promo code state
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [copiedPassId, setCopiedPassId] = useState(false);

  // Customer contact & pickup details
  const [formData, setFormData] = useState({
    name: '',
    roll: '',
    email: '',
    phone: '',
    pickupDay: 'Day 1 (Feb 12) - Opening Ceremony',
  });

  // Payment proof screenshot & transaction ref
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [transactionRef, setTransactionRef] = useState('');
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reservationPass, setReservationPass] = useState<ReservationPassData | null>(null);

  // File input ref for clicking upload
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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

  // Load active pass from localStorage on mount
  useEffect(() => {
    try {
      const savedPass = localStorage.getItem('manzar_merch_pass');
      if (savedPass) {
        setReservationPass(JSON.parse(savedPass));
      }
    } catch {
      // Storage unavailable in restricted mode
    }
  }, []);

  // Fetch current user session and order history whenever drawer opens
  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;

    async function fetchSessionAndOrders() {
      try {
        const res = await fetch('/api/auth/session', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data?.user && isMounted) {
            setCurrentUser(data.user);
            // Auto-populate form fields if not already populated
            setFormData((prev) => ({
              ...prev,
              name: prev.name || data.user.name || '',
              email: prev.email || data.user.email || '',
              phone: prev.phone || data.user.phone || '',
              roll: prev.roll || data.user.college || '',
            }));
          }
        }
      } catch {
        // Guest user
      }

      // Fetch user's linked orders from API
      setIsLoadingOrders(true);
      try {
        const orderRes = await fetch('/api/merch/orders', { cache: 'no-store' });
        if (orderRes.ok) {
          const orderData = await orderRes.json();
          if (orderData?.orders && isMounted) {
            setUserOrders(orderData.orders);
          }
        }
      } catch {
        // Network error
      } finally {
        if (isMounted) setIsLoadingOrders(false);
      }
    }

    fetchSessionAndOrders();

    return () => {
      isMounted = false;
    };
  }, [isOpen]);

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

  // 4. Final payable amount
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

  // Handle Payment Screenshot Selection
  const handleScreenshotChange = (file: File | null) => {
    setPaymentError(null);
    if (!file) {
      setScreenshotFile(null);
      setScreenshotPreview(null);
      return;
    }

    if (!file.type.startsWith('image/')) {
      setPaymentError('Please select a valid image file (PNG, JPG, or WEBP).');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setPaymentError('Image size exceeds 8MB. Please upload a smaller screenshot.');
      return;
    }

    setScreenshotFile(file);

    const reader = new FileReader();
    reader.onload = (e) => {
      setScreenshotPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Submit Pre-Order with Payment Proof to API & Database
  const handleConfirmReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);

    if (!screenshotPreview && !screenshotFile) {
      setPaymentError('Please upload a screenshot of your successful UPI payment to confirm.');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderPayload = {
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
        transactionRef: transactionRef.trim() || undefined,
        paymentProofBase64: screenshotPreview,
      };

      const formDataObj = new FormData();
      if (screenshotFile) {
        formDataObj.append('paymentScreenshot', screenshotFile);
      }
      formDataObj.append('orderData', JSON.stringify(orderPayload));

      const res = await fetch('/api/merch/orders', {
        method: 'POST',
        body: formDataObj,
      });

      const responseData = await res.json();

      if (!res.ok || !responseData.success) {
        throw new Error(responseData.error || 'Failed to submit pre-order. Please try again.');
      }

      const generatedId = responseData.orderNumber || `MNZ-21-${Math.floor(10000 + Math.random() * 90000)}`;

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
        paymentProofUrl: responseData.paymentProofUrl || screenshotPreview || undefined,
        transactionRef: transactionRef.trim() || undefined,
        status: 'PENDING',
      };

      setReservationPass(passData);
      try {
        localStorage.setItem('manzar_merch_pass', JSON.stringify(passData));
      } catch {}

      // Refresh orders in "My Pre-Orders"
      if (responseData.order) {
        setUserOrders((prev) => [responseData.order, ...prev]);
      }

      onClearCart();
      setScreenshotFile(null);
      setScreenshotPreview(null);
      setTransactionRef('');
    } catch (err: any) {
      setPaymentError(err?.message || 'Failed to place pre-order. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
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

  // Email Lookup for Guests
  const handleEmailLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    if (!lookupEmail.trim()) return;

    setIsLoadingOrders(true);
    try {
      const res = await fetch(`/api/merch/orders?email=${encodeURIComponent(lookupEmail.trim())}`);
      const data = await res.json();
      if (res.ok && data?.orders) {
        setUserOrders(data.orders);
        if (data.orders.length === 0) {
          setLookupError('No pre-orders found for this email address.');
        }
      } else {
        setLookupError('Could not locate orders. Please verify your email.');
      }
    } catch {
      setLookupError('Network error while searching for orders.');
    } finally {
      setIsLoadingOrders(false);
    }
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
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#0b0d13] border-l border-white/10 text-white shadow-2xl overflow-hidden"
          >
            {/* Header & Tabs */}
            <div className="flex shrink-0 flex-col border-b border-white/10 bg-[#0e1017]">
              <div className="flex items-center justify-between p-4 pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold font-heading text-white">MANZAR 21.0 Merch</h3>
                    <p className="text-[10px] text-zinc-400 font-mono">Festival Pre-Order Desk</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="flex items-center gap-1 rounded-full p-2 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="text-xs font-mono">Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Tabs */}
              <div className="flex border-t border-white/5 px-3 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('bag')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-mono font-bold transition-all border-b-2 cursor-pointer ${
                    activeTab === 'bag'
                      ? 'border-orange-500 text-white bg-white/[0.03]'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <span>Bag &amp; Checkout</span>
                  <span className="rounded-full bg-white/10 px-1.5 py-0.2 text-[10px] font-mono">
                    {items.reduce((acc, i) => acc + i.quantity, 0)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('my-orders')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-mono font-bold transition-all border-b-2 cursor-pointer ${
                    activeTab === 'my-orders'
                      ? 'border-orange-500 text-white bg-white/[0.03]'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <span>My Pre-Orders</span>
                  {userOrders.length > 0 && (
                    <span className="rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-1.5 py-0.2 text-[10px] font-mono">
                      {userOrders.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* TAB 1: BAG & CHECKOUT */}
            {activeTab === 'bag' && (
              <>
                {reservationPass ? (
                  /* Success Digital Pass Card */
                  <div className="flex-1 p-5 pb-8 space-y-5 flex flex-col justify-between text-center overflow-y-auto overscroll-contain">
                    <div className="space-y-4">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                        <Check className="h-7 w-7" />
                      </div>
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/25">
                          <Check className="w-3 h-3" /> Pre-Order &amp; Payment Submitted
                        </span>
                        <h4 className="text-xl font-bold font-heading text-white mt-1.5">
                          Ready For Fest Pickup!
                        </h4>
                        <p className="text-xs text-emerald-400 font-mono mt-0.5">
                          Linked To Your Delegate Account
                        </p>
                        <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">
                          Hey <strong className="text-white">{reservationPass.name}</strong>, your payment screenshot is logged and your drop is reserved for ICT fest pickup.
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
                            RESERVED PIECES:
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
                            <span>Combo Savings:</span>
                            <span>-₹{reservationPass.comboDiscount}</span>
                          </div>
                        )}
                        {reservationPass.couponDiscount > 0 && (
                          <div className="flex justify-between text-emerald-400 text-[11px]">
                            <span>Coupon ({reservationPass.appliedCoupon}):</span>
                            <span>-₹{reservationPass.couponDiscount}</span>
                          </div>
                        )}

                        {/* Total Paid */}
                        <div className="pt-2 border-t border-white/10 flex justify-between items-baseline">
                          <span className="text-[11px] text-zinc-400">TOTAL PAID VIA UPI:</span>
                          <span className="text-xl font-bold text-white font-mono">
                            ₹{reservationPass.total}
                          </span>
                        </div>

                        {/* Payment Screenshot Thumbnail & Status */}
                        {reservationPass.paymentProofUrl && (
                          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                            <span className="text-[10px] text-zinc-400">Payment Proof:</span>
                            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                              <Check className="w-3 h-3" /> Screenshot Attached
                            </span>
                          </div>
                        )}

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

                      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-left text-[11px] text-zinc-400 space-y-1 font-mono">
                        <p>📍 Collection: Pickup at ICT or Porter by yourself</p>
                        <p>✅ Saved to your account: Revisit this drawer anytime to see this pass</p>
                        <p>🎁 Collectible sticker pack &amp; metal pin included in parcel</p>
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
                          onClick={() => setActiveTab('my-orders')}
                          className="flex-1 py-2.5 rounded-xl bg-orange-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-orange-400 transition-colors cursor-pointer inline-flex items-center justify-center gap-1"
                        >
                          <span>View My Orders</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={handleClearPass}
                        className="text-[10px] text-zinc-500 hover:text-zinc-300 font-mono transition-colors"
                      >
                        Order another piece / New Cart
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
                      Select your preferred apparel on the rail and customize size to pre-order.
                    </p>
                    <div className="flex flex-col gap-2 mt-5 w-full max-w-xs">
                      <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full bg-white px-6 py-2.5 text-xs font-bold text-black hover:bg-zinc-200 transition-all cursor-pointer"
                      >
                        Explore Drops on Rail
                      </button>
                      {userOrders.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setActiveTab('my-orders')}
                          className="rounded-full border border-white/15 bg-white/5 px-6 py-2 text-xs font-mono font-bold text-zinc-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                        >
                          View Past Pre-Orders ({userOrders.length})
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Items & Checkout Form */
                  <div className="flex-1 p-5 pb-8 space-y-5 overflow-y-auto overscroll-contain">
                    {/* User Authentication Status Banner */}
                    {currentUser ? (
                      <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-2.5 text-xs font-mono text-emerald-300">
                        <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
                        <div className="min-w-0 flex-1 truncate">
                          <span className="font-bold">Linked to:</span> {currentUser.name} ({currentUser.email})
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2 rounded-xl bg-orange-500/10 border border-orange-500/25 p-3 text-xs font-mono text-orange-200">
                        <AlertCircle className="w-4 h-4 shrink-0 text-orange-400 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-bold text-orange-300">Account Linking Notice:</p>
                          <p className="text-[11px] text-zinc-300 leading-relaxed">
                            Sign in to automatically link this pre-order so you can revisit and access your digital pass anytime.
                          </p>
                          <Link
                            href="/login?redirect=/merch"
                            className="inline-flex items-center gap-1 font-bold text-orange-400 hover:underline pt-0.5"
                          >
                            <span>Sign In / Register</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* Item List */}
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                        <span>Items in Bag ({items.reduce((acc, i) => acc + i.quantity, 0)})</span>
                        <button
                          type="button"
                          onClick={onClearCart}
                          className="text-[11px] text-zinc-500 hover:text-red-400 transition-colors"
                        >
                          Clear
                        </button>
                      </div>

                      {items.map((item) => (
                        <div
                          key={`${item.product.id}-${item.size}`}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3"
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
                    <div className="pt-1">
                      <form onSubmit={handleApplyCoupon} className="flex gap-2">
                        <div className="relative flex-1">
                          <Ticket className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                          <input
                            type="text"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            placeholder="Promo: MANZAR10 or ICTIAN"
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
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 font-mono text-xs space-y-2">
                      <div className="flex justify-between text-zinc-400">
                        <span>Subtotal</span>
                        <span className="text-white">₹{subtotal}</span>
                      </div>

                      {comboDiscount > 0 && (
                        <div className="flex justify-between text-emerald-400 font-semibold">
                          <span className="inline-flex items-center gap-1">
                            <Gift className="w-3.5 h-3.5" />
                            Festival Combo Pack ({comboCount}× Pair)
                          </span>
                          <span>-₹{comboDiscount}</span>
                        </div>
                      )}

                      {couponDiscount > 0 && (
                        <div className="flex justify-between text-emerald-400 font-semibold">
                          <span>Promo Discount ({appliedCoupon})</span>
                          <span>-₹{couponDiscount}</span>
                        </div>
                      )}

                      <div className="flex justify-between text-zinc-400">
                        <span>Pickup at ICT or Porter by yourself</span>
                        <span className="text-emerald-400 font-bold">FREE (₹0)</span>
                      </div>

                      <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-bold text-white">
                        <span>Total Payable Amount</span>
                        <span className="text-orange-400 text-base">₹{finalTotal}</span>
                      </div>
                    </div>

                    {/* Fast Registration & UPI QR Payment Form */}
                    <form onSubmit={handleConfirmReservation} className="space-y-4 pt-1">
                      {/* Step 1: Customer Details */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-300 font-bold">
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                          <span>1. Festival Pickup Details</span>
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
                            Email Address (Linked to Account) *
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
                            Preferred Pickup Day (at ICT or via Porter)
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
                              Day 2 (Feb 13) - Competitions &amp; Pro Nite
                            </option>
                            <option value="Day 3 (Feb 14) - Grand Finale">
                              Day 3 (Feb 14) - Grand Finale
                            </option>
                          </select>
                        </div>
                      </div>

                      {/* Step 2: UPI QR Payment Desk */}
                      <div className="space-y-3 rounded-2xl border border-orange-500/30 bg-gradient-to-b from-orange-500/10 via-black/40 to-black/80 p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-xs font-mono text-orange-400 font-bold">
                            <QrCode className="w-4 h-4" />
                            <span>2. Scan &amp; Pay via UPI QR</span>
                          </div>
                          <span className="text-[10px] font-mono text-zinc-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                            Instant Verification
                          </span>
                        </div>

                        <div className="rounded-xl bg-black/60 border border-white/10 p-3 text-center space-y-2">
                          <p className="text-[11px] font-mono text-zinc-300">
                            Scan with <strong className="text-white">GPay, PhonePe, Paytm, BHIM or any UPI App</strong>
                          </p>

                          {/* High-Resolution QR Container */}
                          <div className="relative mx-auto w-44 h-44 bg-white p-2.5 rounded-xl shadow-[0_0_25px_rgba(249,115,22,0.25)] border-2 border-orange-500/40">
                            <div className="relative w-full h-full">
                              <Image
                                src="/merch/payment-qr.png"
                                alt="MANZAR 21.0 UPI Payment QR Code"
                                fill
                                sizes="176px"
                                className="object-contain"
                                priority
                              />
                            </div>
                          </div>

                          <div className="inline-block bg-orange-500/20 border border-orange-500/40 rounded-lg px-3 py-1 font-mono">
                            <span className="text-[11px] text-zinc-400 block">EXACT PAYABLE AMOUNT</span>
                            <span className="text-xl font-bold text-orange-400">₹{finalTotal}</span>
                          </div>
                        </div>

                        {/* Step 3: Upload Payment Screenshot Proof */}
                        <div className="space-y-2 pt-1">
                          <label className="block text-[11px] font-mono text-zinc-300 font-bold">
                            3. Upload Payment Screenshot (Mandatory) *
                          </label>

                          <input
                            type="file"
                            ref={fileInputRef}
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleScreenshotChange(e.target.files?.[0] || null)}
                          />

                          {screenshotPreview ? (
                            /* Uploaded preview card */
                            <div className="relative rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 flex items-center gap-3">
                              <div className="relative h-14 w-14 shrink-0 rounded-lg border border-emerald-500/30 overflow-hidden bg-black/60">
                                <Image
                                  src={screenshotPreview}
                                  alt="Payment Proof Screenshot"
                                  fill
                                  sizes="56px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold font-mono">
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Screenshot Attached</span>
                                </div>
                                <p className="text-[10px] text-zinc-400 font-mono truncate mt-0.5">
                                  {screenshotFile?.name || 'payment-proof.png'} (
                                  {Math.round((screenshotFile?.size || 0) / 1024)} KB)
                                </p>
                                <button
                                  type="button"
                                  onClick={() => fileInputRef.current?.click()}
                                  className="text-[10px] text-orange-400 hover:underline font-mono mt-1"
                                >
                                  Change Screenshot
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleScreenshotChange(null)}
                                className="p-1.5 text-zinc-400 hover:text-red-400 transition-colors"
                                aria-label="Remove screenshot"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            /* Dropzone trigger */
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="w-full border-2 border-dashed border-white/20 hover:border-orange-500/60 rounded-xl p-4 text-center bg-black/40 hover:bg-white/[0.02] transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 group"
                            >
                              <div className="h-9 w-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-orange-400 group-hover:border-orange-500/40 transition-colors">
                                <Upload className="w-4 h-4" />
                              </div>
                              <span className="text-xs font-mono font-bold text-zinc-200 group-hover:text-white">
                                Click or Tap to Upload Screenshot
                              </span>
                              <span className="text-[10px] font-mono text-zinc-500">
                                Supports PNG, JPG, WEBP (Max 8MB)
                              </span>
                            </button>
                          )}

                          {/* Optional UTR / Transaction Reference ID */}
                          <div className="pt-1">
                            <label className="block text-[10px] font-mono text-zinc-400 mb-1">
                              UPI Reference / UTR Number (Optional)
                            </label>
                            <input
                              type="text"
                              value={transactionRef}
                              onChange={(e) => setTransactionRef(e.target.value)}
                              placeholder="e.g. 402918294012"
                              className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-xs font-mono focus:outline-none focus:border-orange-500"
                            />
                          </div>

                          {paymentError && (
                            <div className="flex items-center gap-1.5 text-red-400 text-xs font-mono bg-red-500/10 border border-red-500/25 p-2 rounded-lg">
                              <AlertCircle className="w-4 h-4 shrink-0" />
                              <span>{paymentError}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Confirm Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting || (!screenshotPreview && !screenshotFile)}
                        className="w-full py-3.5 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <span>Verifying &amp; Saving Pre-Order...</span>
                        ) : (
                          <>
                            <span>Confirm Festival Reservation &amp; Payment Proof</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>

                      <p className="text-[10px] text-center text-zinc-500 font-mono">
                        Instant digital pass generated · Linked to your delegate login
                      </p>
                    </form>
                  </div>
                )}
              </>
            )}

            {/* TAB 2: MY PRE-ORDERS */}
            {activeTab === 'my-orders' && (
              <div className="flex-1 p-5 pb-8 space-y-4 overflow-y-auto overscroll-contain">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold font-heading text-white">Your Pre-Orders</h4>
                  <span className="text-[11px] font-mono text-zinc-400">
                    {userOrders.length} {userOrders.length === 1 ? 'Order' : 'Orders'}
                  </span>
                </div>

                {/* Session or Guest Info */}
                {currentUser ? (
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-xs font-mono text-zinc-300 flex items-center justify-between">
                    <div>
                      <span className="text-zinc-500 block text-[10px]">LOGGED IN AS</span>
                      <span className="font-bold text-white">{currentUser.name}</span>
                      <span className="text-[11px] text-zinc-400 block">{currentUser.email}</span>
                    </div>
                    <span className="rounded-full bg-emerald-500/20 text-emerald-400 px-2 py-0.5 text-[10px] font-bold border border-emerald-500/30">
                      Synced
                    </span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-xs font-mono text-zinc-400 space-y-1.5">
                      <p className="text-zinc-300 font-bold">Have an account?</p>
                      <p className="text-[11px]">
                        Sign in to view all pre-orders linked to your student/delegate ID.
                      </p>
                      <Link
                        href="/login?redirect=/merch"
                        className="inline-flex items-center gap-1 font-bold text-orange-400 hover:underline pt-1"
                      >
                        <span>Sign In</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>

                    {/* Email Lookup form */}
                    <form onSubmit={handleEmailLookup} className="flex gap-2">
                      <input
                        type="email"
                        value={lookupEmail}
                        onChange={(e) => setLookupEmail(e.target.value)}
                        placeholder="Or search by your order email..."
                        className="flex-1 px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500"
                      />
                      <button
                        type="submit"
                        className="px-3 py-2 rounded-lg bg-white/10 border border-white/15 text-xs font-mono font-bold hover:bg-white/20 transition-all cursor-pointer"
                      >
                        Find
                      </button>
                    </form>
                    {lookupError && (
                      <p className="text-[11px] font-mono text-red-400">{lookupError}</p>
                    )}
                  </div>
                )}

                {/* Orders List */}
                {isLoadingOrders ? (
                  <div className="py-12 text-center text-zinc-500 font-mono text-xs">
                    Loading your pre-orders...
                  </div>
                ) : userOrders.length === 0 ? (
                  <div className="py-12 text-center space-y-3">
                    <div className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500 mx-auto">
                      <Clock className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-mono text-zinc-400">
                      No pre-orders recorded yet.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('bag')}
                      className="rounded-full bg-white px-4 py-2 text-xs font-bold text-black hover:bg-zinc-200 transition-all cursor-pointer"
                    >
                      Browse Merch Bag
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userOrders.map((order) => {
                      const itemsList = Array.isArray(order.items) ? order.items : [];
                      const isPending = order.status === 'PENDING';
                      const isVerified = order.status === 'VERIFIED';
                      const isCollected = order.status === 'COLLECTED';

                      return (
                        <div
                          key={order.id}
                          className="rounded-2xl border border-white/15 bg-white/[0.02] p-4 space-y-3 font-mono text-xs"
                        >
                          {/* Order Header */}
                          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                            <div>
                              <span className="text-[10px] text-zinc-400 block">PASS / ORDER ID</span>
                              <span className="font-bold text-sm text-orange-400 tracking-wider">
                                {order.orderNumber}
                              </span>
                            </div>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                                isVerified
                                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                                  : isCollected
                                  ? 'bg-blue-500/20 text-blue-400 border-blue-500/40'
                                  : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                              }`}
                            >
                              {isVerified
                                ? '✓ Verified'
                                : isCollected
                                ? 'Collected'
                                : 'Pending Verification'}
                            </span>
                          </div>

                          {/* Pickup Day */}
                          <div className="flex justify-between text-[11px] text-zinc-300">
                            <span className="text-zinc-500">Pickup Window:</span>
                            <span className="font-bold text-white">{order.pickupDay}</span>
                          </div>

                          {/* Items Breakdown */}
                          <div className="space-y-1 pt-1 border-t border-white/5">
                            <span className="text-[10px] text-zinc-500 block">RESERVED ALLOCATION:</span>
                            {itemsList.map((it: any, idx: number) => (
                              <div key={idx} className="flex justify-between text-zinc-300 text-[11px]">
                                <span className="truncate max-w-[210px]">
                                  {it.product?.name || 'T-Shirt'} (Size {it.size}) × {it.quantity}
                                </span>
                                <span className="font-bold">
                                  ₹{(it.product?.price || 0) * (it.quantity || 1)}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Total */}
                          <div className="flex justify-between items-baseline pt-2 border-t border-white/10">
                            <span className="text-zinc-400">Total Amount Paid:</span>
                            <span className="text-base font-bold text-white">₹{order.totalAmount}</span>
                          </div>

                          {/* Payment Screenshot Proof Preview */}
                          {order.paymentProofUrl && (
                            <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                              <span className="text-[10px] text-zinc-500">Proof Screenshot:</span>
                              <a
                                href={order.paymentProofUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] text-orange-400 hover:underline"
                              >
                                <Eye className="w-3 h-3" />
                                <span>View Receipt</span>
                              </a>
                            </div>
                          )}

                          {order.transactionRef && (
                            <div className="flex justify-between text-[10px] text-zinc-500">
                              <span>Ref / UTR:</span>
                              <span className="text-zinc-300">{order.transactionRef}</span>
                            </div>
                          )}

                          {/* Instructions */}
                          <div className="rounded-lg bg-black/40 border border-white/5 p-2 text-[10px] text-zinc-400">
                            📍 Collection: Pickup at ICT or Porter by yourself (present pass ID to collect drop parcel).
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default MerchCartDrawer;
