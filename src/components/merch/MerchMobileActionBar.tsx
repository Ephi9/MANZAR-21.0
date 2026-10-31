'use client';

import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartItem } from './MerchCartDrawer';

interface MerchMobileActionBarProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenSizeGuide?: () => void;
}

export function MerchMobileActionBar({
  cartItems,
  onOpenCart,
}: MerchMobileActionBarProps) {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Take combo pack discount into account
  const hoodieCount = cartItems
    .filter((it) => it.product.category === 'hoodies')
    .reduce((sum, it) => sum + it.quantity, 0);
  const teeCount = cartItems
    .filter((it) => it.product.category === 'tees')
    .reduce((sum, it) => sum + it.quantity, 0);
  const comboDiscount = Math.min(hoodieCount, teeCount) * 149;
  const totalPrice = Math.max(0, subtotal - comboDiscount);

  return (
    <div
      className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-50 pointer-events-auto select-none"
      style={{
        bottom: 'max(1.25rem, env(safe-area-inset-bottom, 1.25rem))',
        right: 'max(1.25rem, env(safe-area-inset-right, 1.25rem))',
      }}
    >
      <button
        type="button"
        onClick={onOpenCart}
        aria-label={
          totalItems > 0
            ? `Open festival merch bag, ${totalItems} items, total ₹${totalPrice}`
            : 'Open festival merch bag'
        }
        className="group relative flex items-center gap-2.5 rounded-full bg-white text-black px-4 py-3 sm:px-5 sm:py-3.5 font-bold shadow-[0_8px_30px_rgb(0,0,0,0.5)] border border-white/20 transition-all duration-200 hover:scale-105 active:scale-95 hover:bg-neutral-100 hover:shadow-orange-500/25 cursor-pointer"
      >
        <div className="relative flex items-center justify-center">
          <ShoppingBag className="w-5 h-5 text-black transition-transform duration-200 group-hover:rotate-[-6deg]" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2.5 flex h-4 min-w-4 sm:h-5 sm:min-w-5 items-center justify-center rounded-full bg-orange-600 px-1 text-[9px] sm:text-[10px] font-mono font-bold text-white shadow-md">
              {totalItems}
            </span>
          )}
        </div>
        <span className="text-xs sm:text-sm font-semibold tracking-wide">
          {totalItems > 0 ? (
            <span className="flex items-center gap-1.5 font-mono">
              <span className="hidden xs:inline">Bag</span>
              <span className="text-zinc-400">·</span>
              <span className="font-bold text-black">₹{totalPrice}</span>
            </span>
          ) : (
            <span>Cart</span>
          )}
        </span>
      </button>
    </div>
  );
}

export default MerchMobileActionBar;
