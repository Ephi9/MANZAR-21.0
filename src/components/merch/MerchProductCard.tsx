'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Heart, Eye, ShoppingBag, Check, Star, Sparkles } from 'lucide-react';
import { MerchProduct } from '@/data/merch-data';

interface MerchProductCardProps {
  product: MerchProduct;
  onAddToCart: (product: MerchProduct, size: string) => void;
  onQuickView: (product: MerchProduct, initialSize?: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
}

export function MerchProductCard({
  product,
  onAddToCart,
  onQuickView,
  isWishlisted,
  onToggleWishlist,
}: MerchProductCardProps) {
  const [activeAngle, setActiveAngle] = useState<'front' | 'back' | 'side'>('front');
  const [selectedSize, setSelectedSize] = useState<string>('L');
  const [isAdded, setIsAdded] = useState(false);

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const currentStock = product.stockCount[selectedSize] ?? 10;
  const isLowStock = currentStock <= 10;

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const imageSrc =
    activeAngle === 'back'
      ? product.images.back
      : activeAngle === 'side'
      ? product.images.side
      : product.images.front;

  return (
    <div className="group relative flex flex-col rounded-2xl border border-white/10 bg-[#0c0e14] transition-all duration-300 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/10 overflow-hidden">
      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex flex-col gap-1 items-start">
          {product.badge && (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-600/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase text-white shadow-md backdrop-blur-sm">
              <Sparkles className="w-2.5 h-2.5" />
              {product.badge}
            </span>
          )}
          <span className="rounded-full bg-black/60 border border-white/15 px-2 py-0.5 text-[10px] font-mono font-semibold text-emerald-400 backdrop-blur-md">
            {product.discountBadge}
          </span>
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
            isWishlisted
              ? 'border-red-500/50 bg-red-500/20 text-red-400'
              : 'border-white/15 bg-black/50 text-white/70 hover:text-white hover:bg-black/80'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        onClick={() => onQuickView(product, selectedSize)}
        className="relative aspect-[3/4] w-full bg-gradient-to-b from-[#141720] to-[#0c0e14] p-4 flex items-center justify-center overflow-hidden cursor-pointer"
      >
        {/* Subtle Background Glow matching garment */}
        <div
          className="absolute inset-0 opacity-20 blur-3xl pointer-events-none transition-opacity duration-300 group-hover:opacity-40"
          style={{ backgroundColor: product.colorHex }}
        />

        {/* Product Image with Zoom on hover */}
        <div className="relative h-full w-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <Image
            src={imageSrc}
            alt={`${product.name} - ${activeAngle} view`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)]"
            priority={product.id === 'bone-tee'}
          />
        </div>

        {/* Multi-angle Floating Controls */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-3 inset-x-3 flex items-center justify-between z-20 pointer-events-auto"
        >
          <div className="flex items-center gap-1 bg-black/75 backdrop-blur-md border border-white/10 rounded-full p-0.5 shadow-lg">
            {(['front', 'back', 'side'] as const).map((angle) => (
              <button
                key={angle}
                type="button"
                onClick={() => setActiveAngle(angle)}
                aria-label={`View ${angle} angle`}
                className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold capitalize transition-all cursor-pointer ${
                  activeAngle === angle
                    ? 'bg-white text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {angle}
              </button>
            ))}
          </div>

          {/* Quick View Button */}
          <button
            type="button"
            onClick={() => onQuickView(product, selectedSize)}
            aria-label={`Quick view ${product.name}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 px-3 py-1 text-[11px] font-mono text-zinc-300 hover:text-white hover:border-white/30 transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Details Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Rating and Reviews */}
        <div className="flex items-center justify-between text-xs text-zinc-400 mb-1.5">
          <div className="flex items-center gap-1 text-amber-400">
            <Star className="h-3.5 w-3.5 fill-amber-400" />
            <span className="font-mono font-bold text-white text-[12px]">{product.rating}</span>
            <span className="text-zinc-500 text-[11px]">({product.reviewsCount})</span>
          </div>
          <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
            {product.categoryLabel}
          </span>
        </div>

        {/* Product Title */}
        <h3
          onClick={() => onQuickView(product, selectedSize)}
          className="text-base sm:text-lg font-bold text-white tracking-tight cursor-pointer hover:text-orange-400 transition-colors line-clamp-1"
        >
          {product.name}
        </h3>

        {/* Tagline / Subtitle */}
        <p className="text-xs text-zinc-400 italic line-clamp-1 mt-0.5">
          &ldquo;{product.tagline}&rdquo;
        </p>

        {/* Price & Savings */}
        <div className="mt-2.5 flex items-baseline gap-2.5">
          <span className="text-xl sm:text-2xl font-bold font-mono text-white">
            ₹{product.price}
          </span>
          <span className="text-xs sm:text-sm font-mono text-zinc-500 line-through">
            ₹{product.originalPrice}
          </span>
          <span className="text-[11px] font-mono text-emerald-400 font-semibold">
            Save ₹{product.originalPrice - product.price}
          </span>
        </div>

        {/* Bulk 3-Tee Offer Badge */}
        {product.category === 'tees' && (
          <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-amber-300/90 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
            <span>Buy any 3 tees: Extra 10% OFF</span>
          </div>
        )}

        {/* Color Swatch & GSM Pill */}
        <div className="mt-3 flex items-center justify-between py-1.5 border-t border-white/5">
          <div className="flex items-center gap-2">
            <span
              className="h-3.5 w-3.5 rounded-full border border-white/30 shadow-inner"
              style={{ backgroundColor: product.colorHex }}
              title={product.colorName}
            />
            <span className="text-[11px] font-mono text-zinc-300 truncate max-w-[130px]">
              {product.colorName}
            </span>
          </div>
          <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded bg-white/5 text-zinc-300 border border-white/10">
            {product.gsm} GSM
          </span>
        </div>

        {/* Size Selection Grid */}
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              Select Size
            </span>
            {isLowStock && (
              <span className="text-[10px] font-mono text-amber-400 font-semibold animate-pulse">
                ⚡ Only {currentStock} left in {selectedSize}
              </span>
            )}
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {sizes.map((sz) => {
              const stock = product.stockCount[sz] ?? 10;
              const isOut = stock <= 0;
              return (
                <button
                  key={sz}
                  type="button"
                  disabled={isOut}
                  onClick={() => setSelectedSize(sz)}
                  aria-label={`Size ${sz} (${stock} in stock)`}
                  className={`py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                    selectedSize === sz
                      ? 'bg-white text-black shadow-md ring-1 ring-white'
                      : 'bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {sz}
                </button>
              );
            })}
          </div>
        </div>

        {/* Add to Bag CTA */}
        <div className="mt-4 pt-2">
          <button
            type="button"
            onClick={handleAdd}
            className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-lg ${
              isAdded
                ? 'bg-emerald-500 text-black'
                : 'bg-white text-black hover:bg-zinc-200 hover:scale-[1.01] active:scale-[0.99]'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>Reserved to Bag ({selectedSize})</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Reserve Drop (Size {selectedSize})</span>
              </>
            )}
          </button>
          <p className="mt-1.5 text-[10px] text-center text-zinc-500 font-mono">
            Pre-Order Online · Pickup at ICT or Porter by yourself
          </p>
        </div>
      </div>
    </div>
  );
}

export default MerchProductCard;
