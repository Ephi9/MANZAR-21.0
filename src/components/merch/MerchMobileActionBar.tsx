'use client';

import React from 'react';
import { ShoppingBag, Ruler } from 'lucide-react';
import { CartItem } from './MerchCartDrawer';

interface MerchMobileActionBarProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenSizeGuide: () => void;
}

export function MerchMobileActionBar({
  cartItems,
  onOpenCart,
  onOpenSizeGuide,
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
    <>
      {/* Floating Cart Button for Desktop / Tablet */}
      <button
        type="button"
        onClick={onOpenCart}
        aria-label="Open festival merch bag"
        className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-2.5 rounded-full bg-white px-5 py-3 text-black font-bold shadow-2xl shadow-orange-500/20 border border-white/20 transition-all hover:bg-neutral-200 hover:scale-105 active:scale-95 cursor-pointer"
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[10px] font-mono font-bold text-white shadow">
              {totalItems}
            </span>
          )}
        </div>
        <span className="text-xs uppercase tracking-wider">
          {totalItems > 0 ? `Bag · ₹${totalPrice}` : 'Festival Bag'}
        </span>
      </button>

      {/* Sticky Bottom Bar on Mobile */}
      <div className="fixed bottom-0 inset-x-0 z-40 flex sm:hidden items-center justify-between border-t border-white/10 bg-[#0c0e14]/95 backdrop-blur-lg px-4 py-3 text-white">
        <button
          type="button"
          onClick={onOpenSizeGuide}
          aria-label="Open Size Guide"
          className="flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white p-1.5 cursor-pointer"
        >
          <Ruler className="w-4 h-4 text-orange-400" />
          <span>Size Guide</span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label="Open Merch Bag"
          className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-black shadow-lg cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-orange-600 text-[9px] font-mono font-bold text-white">
                {totalItems}
              </span>
            )}
          </div>
          <span>{totalItems > 0 ? `Reserve (${totalItems}) · ₹${totalPrice}` : 'View Merch Bag'}</span>
        </button>
      </div>
    </>
  );
}

export default MerchMobileActionBar;
