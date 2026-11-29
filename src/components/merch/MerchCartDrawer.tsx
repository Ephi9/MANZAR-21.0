'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Trash2,
  ShoppingBag,
  ShieldCheck,
  Check,
  ArrowRight,
  Copy,
  Printer,
  Gift,
  Upload,
  QrCode,
  AlertCircle,
  Clock,
  Eye,
  Sparkles,
} from 'lucide-react';
import { useModalDismiss } from '@/hooks/useModalDismiss';
import { openSafeScreenshot } from '@/lib/safe-screenshot';
import { MerchOrderStatusBadge, MerchOrderItemRow } from '@/components/merch/MerchOrderStatusBadge';
import type { CartItem, MerchOrderRecord } from '@/types/merch';

export type { CartItem, MerchOrderRecord };

export interface ReservationPassData {
  passId: string;
  items: CartItem[];
  subtotal: number;
  comboDiscount: number;
  couponDiscount?: number;
  appliedCoupon?: string | null;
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

  const [copiedPassId, setCopiedPassId] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Customer contact & pickup details
  const [formData, setFormData] = useState({
    name: '',
    roll: '',
    email: '',
    phone: '',
    pickupDay: 'Pickup at ICT or Porter by yourself',
  });

  // Payment proof screenshot & transaction ref
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [transactionRef, setTransactionRef] = useState('');
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reservationPass, setReservationPass] = useState<ReservationPassData | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // File input ref for clicking upload
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Handle Escape dismissal and body scroll locking
  useModalDismiss(isOpen, onClose);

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

  // 2. Automatic Festival Power Pack Combo Discount (if hoodie & tee paired)
  const hoodieCount = items
    .filter((it) => it.product.category === 'hoodies')
    .reduce((sum, it) => sum + it.quantity, 0);
  const teeCount = items
    .filter((it) => it.product.category === 'tees')
    .reduce((sum, it) => sum + it.quantity, 0);
  const comboCount = Math.min(hoodieCount, teeCount);
  const comboDiscount = comboCount * 149;

  // 3. Automatic 10% Discount on shopping any 3 or more T-shirts
  const teeSubtotal = items
    .filter((it) => it.product.category === 'tees')
    .reduce((sum, it) => sum + it.product.price * it.quantity, 0);
  const teeDiscount = teeCount >= 3 ? Math.round(teeSubtotal * 0.1) : 0;

  // Total discounts combined
  const totalDiscount = comboDiscount + teeDiscount;

  // 4. Final payable amount
  const finalTotal = Math.max(0, subtotal - totalDiscount);

  // Handle Payment Screenshot Selection with client-side canvas compression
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

    if (file.size > 20 * 1024 * 1024) {
      setPaymentError('Image size exceeds 20MB. Please upload a smaller screenshot.');
      return;
    }

    setScreenshotFile(file);

    const reader = new FileReader();
    reader.onload = (e) => {
      const rawDataUrl = e.target?.result as string;
      if (!rawDataUrl) return;

      // Downsample large screenshots on a canvas to ~1200px max and export as JPEG
      // to keep payload lightweight (~120KB) and prevent serverless timeouts
      try {
        const img = new window.Image();
        img.onload = () => {
          const MAX_DIM = 1000;
          let width = img.width;
          let height = img.height;

          if (width > MAX_DIM || height > MAX_DIM) {
            if (width > height) {
              height = Math.round((height * MAX_DIM) / width);
              width = MAX_DIM;
            } else {
              width = Math.round((width * MAX_DIM) / height);
              height = MAX_DIM;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.78);
            setScreenshotPreview(compressedDataUrl);
          } else {
            setScreenshotPreview(rawDataUrl);
          }
        };
        img.onerror = () => {
          setScreenshotPreview(rawDataUrl);
        };
        img.src = rawDataUrl;
      } catch {
        setScreenshotPreview(rawDataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  // Compact any legacy oversized base64 artwork inside cart items before upload
  const compactCartItemsForUpload = async (rawItems: CartItem[]): Promise<CartItem[]> => {
    const compressDataUrl = (dataUrl: string, maxDim = 1200): Promise<string> =>
      new Promise((resolve) => {
        const img = new window.Image();
        img.onload = () => {
          const maxSide = Math.max(img.width, img.height);
          const scale = maxSide > maxDim ? maxDim / maxSide : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/webp', 0.82));
          } else {
            resolve(dataUrl);
          }
        };
        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
      });

    return Promise.all(
      rawItems.map(async (item) => {
        const backImg = item.product?.customBackArtwork || item.product?.images?.back;
        if (!backImg || !backImg.startsWith('data:image/')) {
          return item;
        }
        const compactArt =
          backImg.length > 750_000 ? await compressDataUrl(backImg, 1200) : backImg;
        return {
          ...item,
          product: {
            ...item.product,
            customBackArtwork: undefined,
            images: {
              ...item.product.images,
              back: compactArt,
            },
          },
        };
      })
    );
  };

  // Submit Pre-Order with Payment Proof to API & Database
  const handleConfirmReservation = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPaymentError(null);

    if (!screenshotPreview && !screenshotFile) {
      setPaymentError('Please upload a screenshot of your successful UPI payment to confirm.');
      return;
    }

    setIsSubmitting(true);

    try {
      const compactItems = await compactCartItemsForUpload(items);

      const orderPayload = {
        items: compactItems,
        subtotal,
        comboDiscount: totalDiscount,
        couponDiscount: 0,
        appliedCoupon: null,
        total: finalTotal,
        name: formData.name,
        roll: formData.roll,
        email: formData.email,
        phone: formData.phone,
        pickupDay: formData.pickupDay,
        transactionRef: transactionRef.trim() || undefined,
        paymentProofBase64: screenshotPreview || undefined,
      };

      let res: Response;
      if (screenshotPreview) {
        res = await fetch('/api/merch/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderPayload),
        });
      } else {
        const formDataObj = new FormData();
        if (screenshotFile) {
          formDataObj.append('paymentScreenshot', screenshotFile);
        }
        formDataObj.append('orderData', JSON.stringify(orderPayload));
        res = await fetch('/api/merch/orders', {
          method: 'POST',
          body: formDataObj,
        });
      }

      const rawText = await res.text();
      let responseData: any = null;
      try {
        responseData = rawText ? JSON.parse(rawText) : null;
      } catch {
        responseData = null;
      }

      if (!res.ok || !responseData?.success) {
        if (res.status === 413 || rawText.includes('Request Entity Too Large')) {
          throw new Error(
            'Payment screenshot or custom artwork is too large. Please upload a smaller image and try again.'
          );
        }
        throw new Error(
          responseData?.error ||
            (rawText && rawText.length < 160 ? rawText : '') ||
            'Failed to submit pre-order. Please try again.'
        );
      }

      const generatedId =
        responseData.orderNumber || `MNZ-21-${Math.floor(10000 + Math.random() * 90000)}`;

      const passData: ReservationPassData = {
        ...orderPayload,
        passId: generatedId,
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

  const handleCopyUpi = () => {
    navigator.clipboard.writeText('6006014704@ptsbi');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleClearPass = () => {
    setReservationPass(null);
    try {
      localStorage.removeItem('manzar_merch_pass');
    } catch {}
  };

  // Email Lookup for Guests
  const handleEmailLookup = async (e: React.SyntheticEvent<HTMLFormElement>) => {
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

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Festival Merchandise Bag"
          className="fixed inset-0 z-50 flex items-center justify-center p-0 lg:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container: Single non-scrollable page on desktop, fluid on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            data-lenis-prevent
            className="relative z-10 flex h-full w-full lg:h-[92vh] lg:max-h-212.5 lg:max-w-5xl xl:max-w-6xl flex-col bg-[#0b0d13] border border-white/10 text-white shadow-2xl lg:rounded-3xl overflow-hidden"
          >
            {/* Top Bar with Navigation Tabs and Close Button */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0e1017] px-3 py-2 sm:px-6 sm:py-3">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-400">
                  <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-base font-bold font-heading text-white">
                    MANZAR 21.0 Bag
                  </h3>
                  <p className="text-[9px] sm:text-[11px] text-zinc-400 font-mono">
                    Festival Pre-Order Desk · ICT Mumbai
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-3">
                {/* Tabs */}
                <div className="flex rounded-lg sm:rounded-xl bg-white/5 p-0.5 sm:p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveTab('bag')}
                    className={`flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 rounded-md sm:rounded-lg text-[11px] sm:text-xs font-mono font-bold transition-all cursor-pointer ${
                      activeTab === 'bag'
                        ? 'bg-orange-500 text-black shadow-sm'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span>Bag</span>
                    <span
                      className={`rounded-full px-1.5 py-0.2 text-[9px] sm:text-[10px] font-mono ${
                        activeTab === 'bag' ? 'bg-black/20 text-black' : 'bg-white/10 text-zinc-300'
                      }`}
                    >
                      {items.reduce((acc, i) => acc + i.quantity, 0)}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('my-orders')}
                    className={`flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 rounded-md sm:rounded-lg text-[11px] sm:text-xs font-mono font-bold transition-all cursor-pointer ${
                      activeTab === 'my-orders'
                        ? 'bg-orange-500 text-black shadow-sm'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span>My Pre-Orders</span>
                    {userOrders.length > 0 && (
                      <span className="rounded-full bg-emerald-500/30 text-emerald-300 px-1.5 py-0.2 text-[9px] sm:text-[10px] font-mono">
                        {userOrders.length}
                      </span>
                    )}
                  </button>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 sm:px-3 py-1 sm:py-1.5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-xs font-mono"
                >
                  <span className="hidden sm:inline">Close</span>
                  <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>

            {/* TAB 1: BAG & CHECKOUT */}
            {activeTab === 'bag' && (
              <div className="flex-1 overflow-hidden">
                {reservationPass ? (
                  /* Success Digital Pass Card — Single non-scrollable view on desktop */
                  <div className="h-full overflow-y-auto lg:overflow-hidden p-4 sm:p-6 flex flex-col justify-between">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center flex-1">
                      {/* Left side: Digital Pass */}
                      <div className="lg:col-span-7">
                        <div className="relative rounded-2xl border border-white/15 bg-linear-to-b from-white/8 to-black/80 p-5 text-left font-mono text-xs shadow-inner space-y-3 max-w-xl mx-auto">
                          <div className="flex items-center justify-between border-b border-white/10 pb-3">
                            <div>
                              <span className="text-[10px] text-zinc-400 block">
                                OFFICIAL PASS ID
                              </span>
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

                          <div className="grid grid-cols-2 gap-2 text-[11px] text-zinc-300 pb-2 border-b border-white/5">
                            <div>
                              <span className="text-[10px] text-zinc-500 block">
                                STUDENT / ROLL:
                              </span>
                              <span className="font-bold truncate block">
                                {reservationPass.roll}
                              </span>
                            </div>
                            <div>
                              <span className="text-[10px] text-zinc-500 block">FULFILLMENT:</span>
                              <span className="font-bold truncate block">
                                {reservationPass.pickupDay}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                            <span className="text-[10px] text-zinc-400 block font-bold">
                              RESERVED PIECES:
                            </span>
                            {reservationPass.items.map((it, idx) => (
                              <div
                                key={idx}
                                className="flex justify-between text-zinc-200 text-[11px]"
                              >
                                <span className="truncate max-w-60">
                                  {it.product.name} (Size {it.size}) × {it.quantity}
                                </span>
                                <span className="font-bold">₹{it.product.price * it.quantity}</span>
                              </div>
                            ))}
                          </div>

                          {Number(reservationPass.comboDiscount) > 0 && (
                            <div className="pt-2 border-t border-white/5 flex justify-between items-baseline text-[11px] font-bold text-emerald-400">
                              <span>FESTIVAL DISCOUNT SAVINGS:</span>
                              <span>-₹{reservationPass.comboDiscount}</span>
                            </div>
                          )}

                          <div className="pt-2 border-t border-white/10 flex justify-between items-baseline">
                            <span className="text-[11px] text-zinc-400">TOTAL PAID VIA UPI:</span>
                            <span className="text-xl font-bold text-white font-mono">
                              ₹{reservationPass.total}
                            </span>
                          </div>

                          {reservationPass.paymentProofUrl && (
                            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                              <span className="text-[10px] text-zinc-400">Payment Proof:</span>
                              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                <Check className="w-3 h-3" /> Screenshot Attached
                              </span>
                            </div>
                          )}

                          <div className="pt-3 border-t border-dashed border-white/15 text-center">
                            <div className="flex justify-center gap-1 h-7 items-end opacity-75">
                              {[
                                14, 26, 18, 32, 14, 28, 20, 32, 10, 26, 18, 28, 14, 30, 22, 16, 28,
                                24,
                              ].map((h, i) => (
                                <div
                                  key={i}
                                  className="w-1 bg-white"
                                  style={{ height: `${h}px` }}
                                />
                              ))}
                            </div>
                            <span className="text-[9px] text-zinc-500 tracking-widest block mt-1">
                              DESK BARCODE · ICT MUMBAI MAIN FOYER
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right side: Pickup instructions and actions */}
                      <div className="lg:col-span-5 text-center lg:text-left space-y-4">
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/25">
                          <Check className="w-3.5 h-3.5" />
                          <span>Pre-Order &amp; Payment Submitted</span>
                        </div>
                        <h4 className="text-2xl font-bold font-heading text-white">
                          Ready For Fest Pickup!
                        </h4>
                        <p className="text-xs text-zinc-300 leading-relaxed">
                          Hey <strong className="text-white">{reservationPass.name}</strong>, your
                          drop reservation is locked in. Show this pass ID at the collection counter
                          on festival day.
                        </p>

                        <div className="rounded-xl border border-white/10 bg-white/2 p-3 text-left text-xs text-zinc-400 space-y-1 font-mono">
                          <p>📍 Fulfillment: Pickup at ICT or Porter by yourself</p>
                          <p>
                            ⚡ Show Pass ID{' '}
                            <span className="text-orange-400 font-bold">
                              {reservationPass.passId}
                            </span>{' '}
                            at desk
                          </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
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
                          className="text-xs text-zinc-500 hover:text-zinc-300 font-mono transition-colors block text-center lg:text-left"
                        >
                          Order another piece / New Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ) : items.length === 0 ? (
                  /* Empty State */
                  <div className="h-full flex flex-col items-center justify-center p-6 text-center">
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
                  /* Single non-scrollable page layout for desktop, fluid compact on mobile */
                  <div className="h-full overflow-y-auto lg:overflow-hidden p-2 sm:p-4 lg:p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-3 lg:gap-5 xl:gap-6 items-stretch lg:h-full">
                      {/* Left Column: Items & Summary (5 columns on desktop) */}
                      <div className="lg:col-span-5 flex flex-col gap-2 sm:gap-2.5 lg:gap-3.5 lg:h-full lg:overflow-hidden">
                        {currentUser ? (
                          <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-1.5 sm:p-2.5 text-xs font-mono text-emerald-300 shrink-0">
                            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-emerald-400" />
                            <div className="min-w-0 flex-1 truncate text-[11px] sm:text-xs">
                              <span className="font-bold">Linked:</span> {currentUser.name} (
                              {currentUser.email})
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 p-1.5 sm:p-2.5 text-xs font-mono text-zinc-300 shrink-0">
                            <span className="text-[10px] sm:text-[11px] text-zinc-400">
                              Guest Checkout
                            </span>
                            <Link
                              href="/login?redirect=/merch"
                              className="text-orange-400 font-bold hover:underline text-[10px] sm:text-[11px]"
                            >
                              Sign In / Link →
                            </Link>
                          </div>
                        )}

                        {/* Items in Bag List */}
                        <div className="space-y-1 sm:space-y-2 lg:flex-1 lg:overflow-y-auto pr-1">
                          <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono text-zinc-400 pb-0.5">
                            <span>
                              Reserved Items ({items.reduce((acc, i) => acc + i.quantity, 0)})
                            </span>
                            <button
                              type="button"
                              onClick={onClearCart}
                              className="text-[10px] sm:text-[11px] text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                            >
                              Clear
                            </button>
                          </div>

                          {/* 3-Tee 10% Discount Progress / Unlocked Banner */}
                          {teeCount > 0 && (
                            <div
                              data-testid="tee-discount-banner"
                              className={`rounded-xl border p-2 text-xs font-mono flex items-center justify-between gap-2 transition-all ${
                                teeCount >= 3
                                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                                  : 'border-orange-500/30 bg-orange-500/10 text-amber-300'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 min-w-0">
                                <Sparkles className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                                <span className="text-[10px] sm:text-[11px] font-semibold truncate">
                                  {teeCount >= 3
                                    ? `🎉 10% OFF applied on all ${teeCount} T-shirts!`
                                    : `Add ${3 - teeCount} more T-shirt${3 - teeCount > 1 ? 's' : ''} to unlock 10% OFF!`}
                                </span>
                              </div>
                              <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/40 border border-white/10 font-mono">
                                {teeCount}/3 Tees
                              </span>
                            </div>
                          )}

                          {items.map((item) => (
                            <div
                              key={`${item.product.id}-${item.size}`}
                              className="flex items-center gap-2 sm:gap-3 rounded-xl border border-white/10 bg-white/2 p-1.5 sm:p-2.5"
                            >
                              <div className="relative h-10 w-9 sm:h-14 sm:w-12 shrink-0 rounded-lg border border-white/10 bg-black/40 overflow-hidden flex items-center justify-center">
                                <Image
                                  src={item.product.images.front}
                                  alt={item.product.name}
                                  fill
                                  sizes="50px"
                                  className="object-contain p-0.5 sm:p-1"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-[11px] sm:text-xs font-bold text-white truncate">
                                  {item.product.name}
                                </h4>
                                {item.product.badge === 'BESPOKE CUSTOM' && (
                                  <span className="inline-block mt-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.2 text-[8px] sm:text-[9px] uppercase font-mono font-bold">
                                    Custom A4 Back Print
                                  </span>
                                )}
                                <div className="flex items-center gap-2 mt-0.5 text-[10px] sm:text-[11px] font-mono text-zinc-400">
                                  <span className="rounded bg-white/10 px-1 py-0.2 text-white text-[9px] sm:text-[10px]">
                                    Size {item.size}
                                  </span>
                                  <span className="text-emerald-400 font-bold">
                                    ₹{item.product.price}
                                  </span>
                                  {item.product.originalPrice && (
                                    <span className="line-through text-zinc-500 text-[9px] sm:text-[10px]">
                                      ₹{item.product.originalPrice}
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 mt-0.5 sm:mt-1 font-mono text-xs">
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
                                    className="h-4.5 w-4.5 sm:h-5 sm:w-5 rounded bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-white/10 cursor-pointer text-xs"
                                  >
                                    -
                                  </button>
                                  <span className="w-3 text-center text-white text-[11px] sm:text-xs">
                                    {item.quantity}
                                  </span>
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
                                    className="h-4.5 w-4.5 sm:h-5 sm:w-5 rounded bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-white/10 cursor-pointer text-xs"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.product.id, item.size)}
                                aria-label={`Remove ${item.product.name} size ${item.size} from bag`}
                                className="p-1 sm:p-1.5 text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Order Summary Breakdown (Coupon removed) */}
                        <div className="rounded-xl lg:rounded-2xl border border-white/10 bg-white/2 p-2 sm:p-3.5 font-mono text-xs space-y-1 sm:space-y-2 shrink-0">
                          <div className="flex justify-between text-zinc-400 text-[10px] sm:text-xs">
                            <span>Subtotal</span>
                            <span className="text-white font-bold">₹{subtotal}</span>
                          </div>
                          {teeDiscount > 0 && (
                            <div className="flex justify-between text-emerald-400 font-semibold text-[10px] sm:text-xs">
                              <span className="inline-flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5" />
                                Any 3 T-Shirts Deal (10% OFF)
                              </span>
                              <span>-₹{teeDiscount}</span>
                            </div>
                          )}
                          {comboDiscount > 0 && (
                            <div className="flex justify-between text-emerald-400 font-semibold text-[10px] sm:text-xs">
                              <span className="inline-flex items-center gap-1">
                                <Gift className="w-3.5 h-3.5" />
                                Festival Combo Pack ({comboCount}× Pair)
                              </span>
                              <span>-₹{comboDiscount}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-zinc-400 text-[10px] sm:text-xs">
                            <span>Fulfillment at Counter / Porter</span>
                            <span className="text-emerald-400 font-bold">FREE (₹0)</span>
                          </div>
                          <div className="border-t border-white/10 pt-1 sm:pt-2 flex justify-between items-baseline text-xs sm:text-sm font-bold text-white">
                            <span>Total Payable Amount</span>
                            <span className="text-orange-400 text-sm sm:text-lg font-extrabold">
                              ₹{finalTotal}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Fast Registration & UPI QR Payment Form (7 columns on desktop) */}
                      <div className="lg:col-span-7 flex flex-col justify-between lg:h-full lg:overflow-y-auto pr-1">
                        <form
                          onSubmit={handleConfirmReservation}
                          className="flex flex-col gap-2 sm:gap-2.5 lg:gap-3.5 lg:h-full justify-between"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-2.5 lg:gap-3.5 items-start">
                            {/* Panel 1: Customer Pickup Details */}
                            <div className="space-y-1.5 sm:space-y-2 rounded-xl lg:rounded-2xl border border-white/10 bg-white/2 p-2 sm:p-3.5">
                              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-zinc-200 font-bold border-b border-white/5 pb-1">
                                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                                <span>1. Pickup Details</span>
                              </div>

                              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                                <div>
                                  <label className="block text-[9px] sm:text-[10px] font-mono text-zinc-400 mb-0.5">
                                    Full Name *
                                  </label>
                                  <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) =>
                                      setFormData({ ...formData, name: e.target.value })
                                    }
                                    placeholder="e.g. Aryan Sharma"
                                    className="w-full px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-[11px] sm:text-xs focus:outline-none focus:border-orange-500"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[9px] sm:text-[10px] font-mono text-zinc-400 mb-0.5">
                                    Roll / College *
                                  </label>
                                  <input
                                    type="text"
                                    required
                                    value={formData.roll}
                                    onChange={(e) =>
                                      setFormData({ ...formData, roll: e.target.value })
                                    }
                                    placeholder="22CHEM045 or College"
                                    className="w-full px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-[11px] sm:text-xs focus:outline-none focus:border-orange-500"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                                <div>
                                  <label className="block text-[9px] sm:text-[10px] font-mono text-zinc-400 mb-0.5">
                                    WhatsApp *
                                  </label>
                                  <input
                                    type="tel"
                                    required
                                    value={formData.phone}
                                    onChange={(e) =>
                                      setFormData({ ...formData, phone: e.target.value })
                                    }
                                    placeholder="+91 98765 43210"
                                    className="w-full px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-[11px] sm:text-xs focus:outline-none focus:border-orange-500"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[9px] sm:text-[10px] font-mono text-zinc-400 mb-0.5">
                                    Email Address *
                                  </label>
                                  <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) =>
                                      setFormData({ ...formData, email: e.target.value })
                                    }
                                    placeholder="student@ictmumbai.edu.in"
                                    className="w-full px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-[11px] sm:text-xs focus:outline-none focus:border-orange-500"
                                  />
                                </div>
                              </div>

                              <div>
                                <div className="w-full px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-black/40 border border-white/10 text-orange-400 text-[10px] sm:text-[11px] font-mono font-medium flex items-center gap-1.5">
                                  <span>📍</span>
                                  <span className="text-zinc-200 truncate">
                                    Pickup at ICT or Porter by yourself
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Panel 2: UPI QR Payment & Screenshot Proof */}
                            <div className="space-y-1.5 sm:space-y-2 rounded-xl lg:rounded-2xl border border-orange-500/30 bg-linear-to-b from-orange-500/10 via-black/40 to-black/80 p-2 sm:p-3.5">
                              <div className="flex items-center justify-between border-b border-orange-500/20 pb-1">
                                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-orange-400 font-bold">
                                  <QrCode className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                  <span>2. Scan &amp; Pay UPI</span>
                                </div>
                                <span className="text-[9px] sm:text-[10px] font-mono text-orange-300 font-bold bg-orange-500/20 border border-orange-500/40 px-1.5 sm:px-2 py-0.5 rounded">
                                  Pay ₹{finalTotal}
                                </span>
                              </div>

                              {/* High-Resolution QR Container */}
                              <div className="flex items-center gap-2 sm:gap-3 bg-black/60 border border-white/10 p-1.5 sm:p-2.5 rounded-xl">
                                <div className="relative w-18 h-22 sm:w-24 sm:h-28 shrink-0 bg-white p-1 rounded-lg shadow-md border border-orange-500/40 overflow-hidden">
                                  <Image
                                    src="/merch/payment-qr.png"
                                    alt="MANZAR 21.0 UPI Payment QR Code - Arnav Gupta"
                                    fill
                                    sizes="100px"
                                    className="object-contain"
                                    priority
                                  />
                                </div>
                                <div className="flex-1 min-w-0 space-y-0.5 sm:space-y-1 font-mono text-[10px] sm:text-[11px]">
                                  <div>
                                    <span className="text-[8px] sm:text-[9px] text-zinc-400 block uppercase tracking-wider">
                                      Payee
                                    </span>
                                    <span className="text-white font-bold text-[11px] sm:text-xs truncate block">
                                      Arnav Gupta
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-[8px] sm:text-[9px] text-zinc-400 block uppercase tracking-wider">
                                      UPI ID
                                    </span>
                                    <button
                                      type="button"
                                      onClick={handleCopyUpi}
                                      className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 font-bold text-[9px] sm:text-[11px] bg-orange-500/10 border border-orange-500/30 px-1.5 py-0.5 rounded cursor-pointer transition-colors max-w-full"
                                    >
                                      <span className="truncate">6006014704@ptsbi</span>
                                      {copiedUpi ? (
                                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400 shrink-0" />
                                      ) : (
                                        <Copy className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-orange-400 shrink-0" />
                                      )}
                                    </button>
                                  </div>
                                  <div className="pt-0.5 flex items-baseline gap-1.5">
                                    <span className="text-[9px] sm:text-[10px] text-zinc-400">
                                      Total:
                                    </span>
                                    <span className="text-orange-400 font-extrabold text-xs sm:text-base">
                                      ₹{finalTotal}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Upload Payment Screenshot Proof */}
                              <div>
                                <label className="block text-[10px] font-mono text-zinc-300 font-bold mb-1">
                                  Payment Screenshot Proof *
                                </label>
                                <input
                                  type="file"
                                  ref={fileInputRef}
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    handleScreenshotChange(e.target.files?.[0] || null)
                                  }
                                />

                                {screenshotPreview ? (
                                  <div className="relative rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-1.5 sm:p-2 flex items-center gap-2">
                                    <div className="relative h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-lg border border-emerald-500/30 overflow-hidden bg-black/60">
                                      <Image
                                        src={screenshotPreview}
                                        alt="Payment Proof Screenshot"
                                        fill
                                        sizes="36px"
                                        className="object-cover"
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-1 text-emerald-400 text-[10px] sm:text-[11px] font-bold font-mono">
                                        <Check className="w-3 h-3" />
                                        <span>Screenshot Attached</span>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="text-[10px] text-orange-400 hover:underline font-mono"
                                      >
                                        Change
                                      </button>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => handleScreenshotChange(null)}
                                      className="p-1 text-zinc-400 hover:text-red-400 transition-colors"
                                      aria-label="Remove screenshot"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-full border border-dashed border-white/20 hover:border-orange-500/60 rounded-xl p-2 text-center bg-black/40 hover:bg-white/2 transition-all cursor-pointer flex items-center justify-center gap-2 group"
                                  >
                                    <Upload className="w-3.5 h-3.5 text-zinc-400 group-hover:text-orange-400" />
                                    <span className="text-[11px] font-mono font-bold text-zinc-200 group-hover:text-white">
                                      Upload Payment Screenshot
                                    </span>
                                  </button>
                                )}

                                {/* Optional UTR */}
                                <div className="mt-1">
                                  <input
                                    type="text"
                                    value={transactionRef}
                                    onChange={(e) => setTransactionRef(e.target.value)}
                                    placeholder="UPI Reference / UTR Number (Optional)"
                                    className="w-full px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-[10px] sm:text-[11px] font-mono focus:outline-none focus:border-orange-500"
                                  />
                                </div>
                              </div>

                              {paymentError && (
                                <div className="flex items-center gap-1.5 text-red-400 text-[11px] font-mono bg-red-500/10 border border-red-500/25 p-1.5 rounded-lg">
                                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                  <span>{paymentError}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Submit Confirmation Button */}
                          <div className="space-y-1 pt-1">
                            <button
                              type="submit"
                              disabled={isSubmitting || (!screenshotPreview && !screenshotFile)}
                              className="w-full py-2.5 sm:py-3 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              {isSubmitting ? (
                                <span>Verifying &amp; Saving Pre-Order...</span>
                              ) : (
                                <>
                                  <span>Confirm Pre-Order</span>
                                  <ArrowRight className="w-4 h-4" />
                                </>
                              )}
                            </button>
                            <p className="text-[9px] sm:text-[10px] text-center text-zinc-500 font-mono">
                              Instant digital pass generated · Linked to your delegate login
                            </p>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: MY PRE-ORDERS */}
            {activeTab === 'my-orders' && (
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
                <div className="max-w-4xl mx-auto space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm sm:text-base font-bold font-heading text-white">
                      Your Pre-Orders
                    </h4>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {userOrders.length} {userOrders.length === 1 ? 'Order' : 'Orders'}
                    </span>
                  </div>

                  {currentUser ? (
                    <div className="rounded-xl border border-white/10 bg-white/2 p-3 text-xs font-mono text-zinc-300 flex items-center justify-between">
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
                      <div className="rounded-xl border border-white/10 bg-white/2 p-3 text-xs font-mono text-zinc-400 space-y-1.5">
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
                      <p className="text-xs font-mono text-zinc-400">No pre-orders recorded yet.</p>
                      <button
                        type="button"
                        onClick={() => setActiveTab('bag')}
                        className="rounded-full bg-white px-4 py-2 text-xs font-bold text-black hover:bg-zinc-200 transition-all cursor-pointer"
                      >
                        Browse Merch Bag
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {userOrders.map((order) => {
                        const itemsList = Array.isArray(order.items) ? order.items : [];

                        return (
                          <div
                            key={order.id}
                            className="rounded-2xl border border-white/15 bg-white/2 p-4 space-y-3 font-mono text-xs"
                          >
                            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                              <div>
                                <span className="text-[10px] text-zinc-400 block">
                                  PASS / ORDER ID
                                </span>
                                <span className="font-bold text-sm text-orange-400 tracking-wider">
                                  {order.orderNumber}
                                </span>
                              </div>
                              <MerchOrderStatusBadge status={order.status} />
                            </div>

                            <div className="flex justify-between text-[11px] text-zinc-300">
                              <span className="text-zinc-500">Fulfillment:</span>
                              <span className="font-bold text-white">{order.pickupDay}</span>
                            </div>

                            <div className="space-y-1 pt-1 border-t border-white/5">
                              <span className="text-[10px] text-zinc-500 block">
                                RESERVED ALLOCATION:
                              </span>
                              {itemsList.map((it: any, idx: number) => (
                                <MerchOrderItemRow key={idx} item={it} />
                              ))}
                            </div>

                            <div className="flex justify-between items-baseline pt-2 border-t border-white/10">
                              <span className="text-zinc-400">Total Amount Paid:</span>
                              <span className="text-base font-bold text-white">
                                ₹{order.totalAmount}
                              </span>
                            </div>

                            {order.paymentProofUrl && (
                              <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                                <span className="text-[10px] text-zinc-500">Proof Screenshot:</span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    openSafeScreenshot(
                                      order.paymentProofUrl,
                                      `Receipt - ${order.orderNumber}`
                                    )
                                  }
                                  className="inline-flex items-center gap-1 text-[11px] text-orange-400 hover:underline cursor-pointer"
                                >
                                  <Eye className="w-3 h-3" />
                                  <span>View Receipt</span>
                                </button>
                              </div>
                            )}

                            {order.transactionRef && (
                              <div className="flex justify-between text-[10px] text-zinc-500">
                                <span>Ref / UTR:</span>
                                <span className="text-zinc-300">{order.transactionRef}</span>
                              </div>
                            )}

                            <div className="rounded-lg bg-black/40 border border-white/5 p-2 text-[10px] text-zinc-400">
                              📍 Collection: Pickup at ICT or Porter by yourself (present pass ID).
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default MerchCartDrawer;
