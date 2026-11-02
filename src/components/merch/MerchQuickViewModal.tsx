'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Star,
  ShoppingBag,
  Check,
  ShieldCheck,
  Ruler,
  Sparkles,
  ZoomIn,
} from 'lucide-react';
import { MerchProduct, TEE_SIZE_CHART, HOODIE_SIZE_CHART } from '@/data/merch-data';

interface MerchQuickViewModalProps {
  product: MerchProduct | null;
  initialSize?: string;
  onClose: () => void;
  onAddToCart: (product: MerchProduct, size: string, quantity: number) => void;
}

export function MerchQuickViewModal({
  product,
  initialSize = 'L',
  onClose,
  onAddToCart,
}: MerchQuickViewModalProps) {
  const [selectedAngle, setSelectedAngle] = useState<'front' | 'back' | 'side'>('front');
  const [selectedSize, setSelectedSize] = useState<string>(initialSize);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'sizechart' | 'care'>('overview');
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');
  const [heightCm, setHeightCm] = useState<number>(175);
  const [weightKg, setWeightKg] = useState<number>(70);
  const [isAdded, setIsAdded] = useState(false);

  // Fabric texture zoom inspection state
  const [isZooming, setIsZooming] = useState(false);
  const [zoomCoords, setZoomCoords] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const imageStageRef = useRef<HTMLDivElement>(null);

  // Sync initial size when product changes
  useEffect(() => {
    if (initialSize) {
      setSelectedSize(initialSize);
    }
    setSelectedAngle('front');
    setQuantity(1);
    setIsZooming(false);
  }, [product, initialSize]);

  // Keyboard Escape listener & document body scroll lock
  useEffect(() => {
    if (!product) return;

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
  }, [product, onClose]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageStageRef.current) return;
    const rect = imageStageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomCoords({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const handleAdd = () => {
    if (!product) return;
    onAddToCart(product, selectedSize, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1100);
  };

  // Smart size calculator logic
  const calculateRecommendedSize = (h: number, w: number) => {
    if (w < 60) return 'S';
    if (w < 72 && h < 178) return 'M';
    if (w < 84 || h < 185) return 'L';
    if (w < 95) return 'XL';
    return 'XXL';
  };

  const recommendedSize = calculateRecommendedSize(heightCm, weightKg);
  const sizeChart = product?.category === 'hoodies' ? HOODIE_SIZE_CHART : TEE_SIZE_CHART;

  const currentImage = product
    ? selectedAngle === 'back'
      ? product.images.back
      : selectedAngle === 'side'
      ? product.images.side
      : product.images.front
    : '';

  return (
    <AnimatePresence>
      {product && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            data-lenis-prevent
            className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#0f1118] p-5 sm:p-8 text-white shadow-2xl z-10 max-h-[92vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-zinc-300 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Gallery Column */}
              <div className="flex flex-col items-center">
                {/* Main Interactive Stage with Texture Zoom */}
                <div
                  ref={imageStageRef}
                  onMouseEnter={() => setIsZooming(true)}
                  onMouseLeave={() => setIsZooming(false)}
                  onMouseMove={handleMouseMove}
                  className="relative aspect-[3/4] w-full max-w-sm rounded-xl border border-white/10 bg-gradient-to-b from-[#171a24] to-[#0f1118] p-6 flex items-center justify-center overflow-hidden cursor-crosshair select-none"
                >
                  <div
                    className="absolute inset-0 opacity-25 blur-3xl pointer-events-none"
                    style={{ backgroundColor: product.colorHex }}
                  />

                  {/* Standard Image */}
                  <Image
                    src={currentImage}
                    alt={`${product.name} ${selectedAngle}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className={`object-contain drop-shadow-[0_16px_32px_rgba(0,0,0,0.9)] transition-all duration-300 ${
                      isZooming ? 'opacity-20 scale-95' : 'opacity-100 scale-100'
                    }`}
                  />

                  {/* Interactive Loupe Zoom Overlay */}
                  {isZooming && (
                    <div
                      className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none"
                      style={{
                        backgroundImage: `url(${currentImage})`,
                        backgroundPosition: `${zoomCoords.x}% ${zoomCoords.y}%`,
                        backgroundSize: '240%',
                        backgroundRepeat: 'no-repeat',
                      }}
                    />
                  )}

                  {product.badge && (
                    <span className="absolute top-3 left-3 rounded-full bg-orange-600/90 border border-orange-500/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                      {product.badge}
                    </span>
                  )}

                  {/* Zoom hint badge */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/60 border border-white/10 px-2 py-0.5 text-[10px] font-mono text-zinc-300 backdrop-blur-md pointer-events-none">
                    <ZoomIn className="w-3 h-3 text-orange-400" />
                    <span>{isZooming ? 'Zooming 2.4x' : 'Hover to Inspect'}</span>
                  </div>
                </div>

                {/* Thumbnails Angle Switcher */}
                <div className="mt-3 flex items-center gap-3">
                  {(['front', 'back', 'side'] as const).map((angle) => {
                    const thumb =
                      angle === 'back'
                        ? product.images.back
                        : angle === 'side'
                        ? product.images.side
                        : product.images.front;
                    return (
                      <button
                        key={angle}
                        type="button"
                        onClick={() => setSelectedAngle(angle)}
                        className={`relative h-16 w-14 rounded-lg border overflow-hidden transition-all cursor-pointer ${
                          selectedAngle === angle
                            ? 'border-white ring-2 ring-white/50 bg-white/10'
                            : 'border-white/15 bg-black/40 hover:border-white/40'
                        }`}
                      >
                        <Image
                          src={thumb}
                          alt=""
                          fill
                          sizes="60px"
                          className="object-contain p-1"
                        />
                        <span className="absolute bottom-0 inset-x-0 bg-black/75 py-0.5 text-[9px] font-mono capitalize text-center text-zinc-300">
                          {angle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Information Column */}
              <div className="flex flex-col">
                {/* Category & Rating */}
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="font-mono uppercase tracking-widest text-orange-400 font-bold">
                    {product.categoryLabel}
                  </span>
                  <div className="flex items-center gap-1.5 text-amber-400 font-mono">
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <span className="font-bold text-white">{product.rating}</span>
                    <span className="text-zinc-500">({product.reviewsCount} reviews)</span>
                  </div>
                </div>

                {/* Title & Tagline */}
                <h2
                  id="quick-view-title"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1"
                >
                  {product.name}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 italic mt-0.5">
                  &ldquo;{product.tagline}&rdquo;
                </p>

                {/* Price Row */}
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-2xl sm:text-3xl font-bold font-mono text-white">
                    ₹{product.price}
                  </span>
                  <span className="text-base font-mono text-zinc-500 line-through">
                    ₹{product.originalPrice}
                  </span>
                  <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 text-xs font-mono font-bold text-emerald-400">
                    {product.discountBadge}
                  </span>
                </div>

                {/* Tab Navigation */}
                <div className="mt-5 flex border-b border-white/10 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setActiveTab('overview')}
                    className={`pb-2 px-3 border-b-2 font-bold cursor-pointer transition-colors ${
                      activeTab === 'overview'
                        ? 'border-orange-500 text-white'
                        : 'border-transparent text-zinc-400 hover:text-white'
                    }`}
                  >
                    Overview & Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('sizechart')}
                    className={`pb-2 px-3 border-b-2 font-bold cursor-pointer transition-colors ${
                      activeTab === 'sizechart'
                        ? 'border-orange-500 text-white'
                        : 'border-transparent text-zinc-400 hover:text-white'
                    }`}
                  >
                    Size Calculator
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('care')}
                    className={`pb-2 px-3 border-b-2 font-bold cursor-pointer transition-colors ${
                      activeTab === 'care'
                        ? 'border-orange-500 text-white'
                        : 'border-transparent text-zinc-400 hover:text-white'
                    }`}
                  >
                    Fabric & Care
                  </button>
                </div>

                {/* Tab Content */}
                <div className="py-4 text-xs">
                  {activeTab === 'overview' && (
                    <div className="space-y-3 text-zinc-300 leading-relaxed">
                      <p>{product.description}</p>
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
                        <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-[10px] text-zinc-400 block font-mono">FABRIC DENSITY</span>
                          <span className="font-bold text-white font-mono text-sm">{product.gsm} GSM</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-[10px] text-zinc-400 block font-mono">SILHOUETTE</span>
                          <span className="font-bold text-white font-mono truncate block">{product.fit}</span>
                        </div>
                      </div>
                      <ul className="space-y-1.5 pt-1 text-[11px] text-zinc-300">
                        {product.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeTab === 'sizechart' && (
                    <div className="space-y-3">
                      {/* Unit Switcher */}
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400 font-mono text-[11px]">GARMENT MEASUREMENTS</span>
                        <div className="flex items-center rounded-lg bg-white/5 p-0.5 border border-white/10">
                          <button
                            type="button"
                            onClick={() => setUnit('inches')}
                            className={`px-2 py-0.5 text-[10px] rounded font-mono ${
                              unit === 'inches' ? 'bg-white text-black font-bold' : 'text-zinc-400'
                            }`}
                          >
                            Inches
                          </button>
                          <button
                            type="button"
                            onClick={() => setUnit('cm')}
                            className={`px-2 py-0.5 text-[10px] rounded font-mono ${
                              unit === 'cm' ? 'bg-white text-black font-bold' : 'text-zinc-400'
                            }`}
                          >
                            CM
                          </button>
                        </div>
                      </div>

                      {/* Table */}
                      <div className="overflow-x-auto rounded-lg border border-white/10">
                        <table className="w-full text-left font-mono text-[11px]">
                          <thead className="bg-white/5 text-zinc-400 border-b border-white/10">
                            <tr>
                              <th className="p-2">Size</th>
                              <th className="p-2">Chest</th>
                              <th className="p-2">Length</th>
                              <th className="p-2">Shoulder</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {sizeChart.map((row) => (
                              <tr
                                key={row.size}
                                className={selectedSize === row.size ? 'bg-orange-500/15 font-bold text-white' : 'text-zinc-300'}
                              >
                                <td className="p-2 font-bold">{row.size}</td>
                                <td className="p-2">{unit === 'inches' ? `${row.chestInches}"` : `${row.chestCm} cm`}</td>
                                <td className="p-2">{unit === 'inches' ? `${row.lengthInches}"` : `${row.lengthCm} cm`}</td>
                                <td className="p-2">{unit === 'inches' ? `${row.shoulderInches}"` : `${row.shoulderCm} cm`}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Smart Fit Recommender */}
                      <div className="rounded-xl border border-orange-500/30 bg-orange-500/10 p-3 space-y-2">
                        <div className="flex items-center gap-1.5 text-orange-400 font-mono text-[11px] font-bold">
                          <Ruler className="w-3.5 h-3.5" />
                          <span>Interactive Height / Weight Size Recommender</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-[11px]">
                          <div>
                            <label className="text-zinc-400 block mb-1">Height: {heightCm} cm</label>
                            <input
                              type="range"
                              min="150"
                              max="200"
                              value={heightCm}
                              onChange={(e) => setHeightCm(Number(e.target.value))}
                              className="w-full accent-orange-500"
                            />
                          </div>
                          <div>
                            <label className="text-zinc-400 block mb-1">Weight: {weightKg} kg</label>
                            <input
                              type="range"
                              min="45"
                              max="110"
                              value={weightKg}
                              onChange={(e) => setWeightKg(Number(e.target.value))}
                              className="w-full accent-orange-500"
                            />
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-zinc-300 text-[11px]">
                            Recommended streetwear size:
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedSize(recommendedSize)}
                            className="px-2.5 py-1 rounded bg-white text-black font-bold font-mono text-[11px] hover:bg-zinc-200 cursor-pointer"
                          >
                            Apply Size {recommendedSize}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'care' && (
                    <div className="space-y-3">
                      <p className="text-zinc-300 leading-relaxed">
                        <strong className="text-white">Fabric Composition:</strong> {product.fabric}
                      </p>
                      <ul className="space-y-1.5 text-[11px] text-zinc-400">
                        {product.careInstructions.map((inst, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{inst}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Size Selector */}
                <div className="mt-2">
                  <div className="flex items-center justify-between mb-1.5 text-xs font-mono">
                    <span className="text-zinc-400 uppercase tracking-wider">Select Size</span>
                    <span className="text-zinc-500">
                      Remaining in {selectedSize}: {product.stockCount[selectedSize] ?? 10} units
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`py-2 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                          selectedSize === sz
                            ? 'bg-white text-black shadow-md ring-2 ring-white'
                            : 'bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Stepper & Add to Bag CTA */}
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex items-center rounded-xl border border-white/10 bg-white/5 p-1 font-mono">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      aria-label="Decrease quantity"
                      className="h-9 w-9 rounded-lg hover:bg-white/10 text-zinc-300 font-bold flex items-center justify-center cursor-pointer text-base"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.min(5, quantity + 1))}
                      aria-label="Increase quantity"
                      className="h-9 w-9 rounded-lg hover:bg-white/10 text-zinc-300 font-bold flex items-center justify-center cursor-pointer text-base"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`flex-1 py-3 px-6 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xl ${
                      isAdded
                        ? 'bg-emerald-500 text-black'
                        : 'bg-white text-black hover:bg-zinc-200 hover:scale-[1.01]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Merch Bag!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Reserve {quantity} Piece{quantity > 1 ? 's' : ''} (Size {selectedSize})</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-zinc-500 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Pre-Order Online · Pickup at ICT or Porter by yourself</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default MerchQuickViewModal;
