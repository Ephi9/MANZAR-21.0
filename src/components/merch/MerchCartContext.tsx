'use client';

import * as React from 'react';
import { MerchProduct } from '@/data/merch-data';
import { CartItem } from './MerchCartDrawer';

export interface MerchCartContextType {
  cartItems: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: MerchProduct, size: string, quantity?: number) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  clearCart: () => void;
  addBundle: (items: { product: MerchProduct; size: string; quantity: number }[]) => void;
  totalItems: number;
  subtotal: number;
  comboDiscount: number;
  teeDiscount: number;
  totalDiscount: number;
  teeCount: number;
  totalPrice: number;
}

const MerchCartContext = React.createContext<MerchCartContextType | null>(null);

export function MerchCartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  // Hydrate on mount from localStorage
  React.useEffect(() => {
    try {
      const savedCart = localStorage.getItem('manzar_merch_cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch {}
  }, []);

  const saveCart = (items: CartItem[]) => {
    try {
      localStorage.setItem('manzar_merch_cart', JSON.stringify(items));
    } catch {}
  };

  const addToCart = React.useCallback((product: MerchProduct, size: string, quantity = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (it) => it.product.id === product.id && it.size === size
      );
      let updated: CartItem[];
      if (existingIndex > -1) {
        updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
      } else {
        updated = [...prev, { product, size, quantity }];
      }
      saveCart(updated);
      return updated;
    });
  }, []);

  const updateQuantity = React.useCallback((productId: string, size: string, quantity: number) => {
    setCartItems((prev) => {
      const updated = prev.map((item) => {
        if (item.product.id === productId && item.size === size) {
          return { ...item, quantity };
        }
        return item;
      });
      saveCart(updated);
      return updated;
    });
  }, []);

  const removeFromCart = React.useCallback((productId: string, size: string) => {
    setCartItems((prev) => {
      const updated = prev.filter(
        (it) => !(it.product.id === productId && it.size === size)
      );
      saveCart(updated);
      return updated;
    });
  }, []);

  const clearCart = React.useCallback(() => {
    setCartItems([]);
    try {
      localStorage.removeItem('manzar_merch_cart');
    } catch {}
  }, []);

  const addBundle = React.useCallback((items: { product: MerchProduct; size: string; quantity: number }[]) => {
    setCartItems((prev) => {
      const updated = [...prev];
      items.forEach((item) => {
        const existingIndex = updated.findIndex(
          (it) => it.product.id === item.product.id && it.size === item.size
        );
        if (existingIndex > -1) {
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + item.quantity,
          };
        } else {
          updated.push({ product: item.product, size: item.size, quantity: item.quantity });
        }
      });
      saveCart(updated);
      return updated;
    });
    setIsCartOpen(true);
  }, []);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const hoodieCount = cartItems
    .filter((it) => it.product.category === 'hoodies')
    .reduce((sum, it) => sum + it.quantity, 0);
  const teeCount = cartItems
    .filter((it) => it.product.category === 'tees')
    .reduce((sum, it) => sum + it.quantity, 0);
  const comboDiscount = Math.min(hoodieCount, teeCount) * 149;

  // 10% off when shopping any 3 or more t-shirts
  const teeSubtotal = cartItems
    .filter((it) => it.product.category === 'tees')
    .reduce((sum, it) => sum + it.product.price * it.quantity, 0);
  const teeDiscount = teeCount >= 3 ? Math.round(teeSubtotal * 0.1) : 0;
  const totalDiscount = comboDiscount + teeDiscount;
  const totalPrice = Math.max(0, subtotal - totalDiscount);

  const value = React.useMemo(
    () => ({
      cartItems,
      isCartOpen,
      setIsCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      addBundle,
      totalItems,
      subtotal,
      comboDiscount,
      teeDiscount,
      totalDiscount,
      teeCount,
      totalPrice,
    }),
    [
      cartItems,
      isCartOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      addBundle,
      totalItems,
      subtotal,
      comboDiscount,
      teeDiscount,
      totalDiscount,
      teeCount,
      totalPrice,
    ]
  );

  return (
    <MerchCartContext.Provider value={value}>
      {children}
    </MerchCartContext.Provider>
  );
}

export function useMerchCart(): MerchCartContextType {
  const context = React.useContext(MerchCartContext);
  if (!context) {
    return {
      cartItems: [],
      isCartOpen: false,
      setIsCartOpen: () => {},
      openCart: () => {},
      closeCart: () => {},
      addToCart: () => {},
      updateQuantity: () => {},
      removeFromCart: () => {},
      clearCart: () => {},
      addBundle: () => {},
      totalItems: 0,
      subtotal: 0,
      comboDiscount: 0,
      teeDiscount: 0,
      totalDiscount: 0,
      teeCount: 0,
      totalPrice: 0,
    };
  }
  return context;
}

