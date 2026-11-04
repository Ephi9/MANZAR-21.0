'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import ClothingRailHero from '@/components/ui/product-rail-gallery';
import { RAIL_DEMO_ITEMS } from '@/components/ui/product-rail-demo';
import {
  MERCH_PRODUCTS,
  MerchProduct,
} from '@/data/merch-data';
import { MerchTicker } from '@/components/merch/MerchTicker';
import { MerchProductCard } from '@/components/merch/MerchProductCard';
import { MerchQuickViewModal } from '@/components/merch/MerchQuickViewModal';
import { MerchCartDrawer } from '@/components/merch/MerchCartDrawer';
import { MerchSizeGuideModal } from '@/components/merch/MerchSizeGuideModal';
import { MerchFaqSection } from '@/components/merch/MerchFaqSection';
import { useMerchCart } from '@/components/merch/MerchCartContext';
import { ShoppingBag, Ruler, Filter, ArrowDown, Search, Sun, Moon } from 'lucide-react';

// Dynamic import with ssr: false ensures WebGL canvas initializes cleanly on client
const Merch3DCanvas = dynamic(() => import('@/components/merch/Merch3DCanvas'), {
  ssr: false,
});

export function MerchClient() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useMerchCart();

  const [quickViewProduct, setQuickViewProduct] = React.useState<MerchProduct | null>(null);
  const [quickViewInitialSize, setQuickViewInitialSize] = React.useState<string>('L');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = React.useState(false);
  const [wishlist, setWishlist] = React.useState<Set<string>>(new Set());

  // Filter & Sort state
  const [categoryFilter, setCategoryFilter] = React.useState<'all' | 'tees' | 'hoodies'>('all');
  const [sortBy, setSortBy] = React.useState<'featured' | 'price-asc' | 'price-desc' | 'discount'>('featured');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [merchTheme, setMerchTheme] = React.useState<'dark' | 'light'>('dark');

  // Hydrate wishlist from localStorage on client
  React.useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem('manzar_merch_wishlist');
      if (savedWishlist) {
        setWishlist(new Set(JSON.parse(savedWishlist)));
      }
    } catch {}
  }, []);

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      try {
        localStorage.setItem('manzar_merch_wishlist', JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  const scrollToCatalog = () => {
    const lenis = typeof window !== 'undefined' ? (window as any).__lenis : null;
    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo('#drops', { offset: -70 });
    } else {
      const el = document.getElementById('drops');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Filtered & Sorted products
  const filteredProducts = React.useMemo(() => {
    let list = [...MERCH_PRODUCTS];

    if (categoryFilter !== 'all') {
      list = list.filter((p) => p.category === categoryFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      list.sort((a, b) => b.originalPrice - b.price - (a.originalPrice - a.price));
    }

    return list;
  }, [categoryFilter, sortBy, searchQuery]);

  const isDark = merchTheme === 'dark';
  const bg = isDark ? '#0b0d13' : '#FAFAFC';

  return (
    <div className={`relative flex min-h-screen w-full flex-col overflow-x-hidden ${isDark ? 'text-zinc-100' : 'text-zinc-900'} transition-colors duration-500`} style={{ backgroundColor: bg }}>
      {/* Theme Toggle — fixed top-right near navbar */}
      <button
        type="button"
        onClick={() => setMerchTheme(prev => prev === 'light' ? 'dark' : 'light')}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        className={`fixed top-[4.5rem] right-4 z-50 flex h-9 w-9 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer ${
          isDark
            ? 'border-white/20 bg-white/10 text-amber-300 hover:bg-white/15'
            : 'border-zinc-300 bg-white/90 text-zinc-700 hover:bg-zinc-100'
        }`}
      >
        {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      {/* Checkered Grid Background */}
      <div
        className="pointer-events-none fixed inset-0 z-0 select-none transition-colors duration-500"
        style={{
          backgroundColor: bg,
          backgroundImage: isDark
            ? `linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
               repeating-conic-gradient(rgba(255, 255, 255, 0.01) 0% 25%, transparent 0% 50%)`
            : `linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
               repeating-conic-gradient(rgba(0, 0, 0, 0.012) 0% 25%, transparent 0% 50%)`,
          backgroundSize: '32px 32px, 32px 32px, 64px 64px',
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 transition-colors duration-500" style={{ background: `radial-gradient(circle at center, transparent 30%, ${bg} 90%)` }} />
      </div>

      {/* Top Scrolling Marquee Ticker */}
      <div className="relative z-10 pt-14 sm:pt-16">
        <MerchTicker />
      </div>

      {/* 1. HERO SECTION: 3D Clothing Rail & Stage */}
      <section className="relative flex flex-col items-center justify-center pt-2 pb-4 px-4 overflow-hidden min-h-[calc(100vh-4.25rem)]">
        {/* Full-scene transparent WebGL Canvas (Cursor-tracking light & floating 3D dust particles) */}
        <Merch3DCanvas />

        {/* Stage Vignettes */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-40 z-[2] transition-colors duration-500 ${isDark ? 'bg-gradient-to-b from-[#0b0d13] via-[#0b0d13]/60 to-transparent' : 'bg-gradient-to-b from-[#FAFAFC] via-[#FAFAFC]/60 to-transparent'}`}
          aria-hidden="true"
        />
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-40 z-[2] transition-colors duration-500 ${isDark ? 'bg-gradient-to-t from-[#0b0d13] via-[#0b0d13]/80 to-transparent' : 'bg-gradient-to-t from-[#FAFAFC] via-[#FAFAFC]/80 to-transparent'}`}
          aria-hidden="true"
        />


        {/* Native 3D Clothing Rail — Full-bleed, edge-to-edge on mobile and desktop */}
        <div className={`relative z-20 w-full flex flex-col items-center justify-center flex-1 my-1 ${isDark ? '[&_[data-slot=clothing-rail-hero]]:text-zinc-100 [&_h2]:text-zinc-100 [&_p]:text-zinc-400' : ''}`}>
          <ClothingRailHero
            items={RAIL_DEMO_ITEMS}
            hanger="silver"
            caption="Brush along the rail, slide a hanger, lift a piece to see the back."
            autoplay={true}
            action={
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className={`inline-flex items-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold shadow-lg outline-none transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${isDark ? 'bg-white text-zinc-900 shadow-white/10 hover:bg-zinc-200' : 'bg-zinc-900 text-white shadow-zinc-900/10 hover:bg-zinc-800'}`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Shop the edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className={`inline-flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-semibold shadow-sm backdrop-blur-md transition-all duration-200 cursor-pointer ${isDark ? 'border-white/20 bg-white/10 text-zinc-200 hover:bg-white/15' : 'border-zinc-300 bg-white/90 text-zinc-800 hover:bg-white hover:border-zinc-400'}`}
                >
                  <Ruler className="w-4 h-4 text-orange-400" />
                  <span>Fit & Size Guide</span>
                </button>
              </div>
            }
          />
        </div>

        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={scrollToCatalog}
          className={`relative z-20 mt-2 flex items-center gap-1.5 text-xs font-mono transition-colors cursor-pointer ${isDark ? 'text-zinc-500 hover:text-zinc-200' : 'text-zinc-500 hover:text-zinc-900'}`}
        >
          <span>Explore All 3 Drops Below</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </button>
      </section>

      {/* 2. PRODUCT CATALOG DROPS SECTION */}
      <section id="drops" className={`relative z-20 w-full max-w-7xl mx-auto px-4 py-16 scroll-mt-24 transition-colors duration-500`} style={{ backgroundColor: bg }}>
        {/* Section Header */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b pb-6 ${isDark ? 'border-white/10' : 'border-zinc-200'}`}>
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-orange-600 font-bold mb-1">
              <span>EXCLUSIVE LINEUP</span>
              <span className="text-zinc-400">✦</span>
              <span>3 LIMITED PIECES</span>
            </div>
            <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight font-heading ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              The 21.0 Collection
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1 max-w-md">
              Each piece is crafted from premium ring-spun cotton and heavy fleece with custom festival typography.
            </p>
          </div>

          {/* Sort & Search Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Sort Dropdown */}
            <div className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 border text-xs font-mono shadow-sm ${isDark ? 'bg-white/5 border-white/10 text-zinc-200' : 'bg-white border-zinc-200 text-zinc-800'}`}>
              <Filter className="w-3.5 h-3.5 text-zinc-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort collection drops"
                className={`bg-transparent focus:outline-none cursor-pointer ${isDark ? 'text-zinc-200' : 'text-zinc-900'}`}
              >
                <option value="featured" className={isDark ? "bg-zinc-800 text-zinc-100" : "bg-white text-zinc-900"}>
                  Featured Lineup
                </option>
                <option value="price-asc" className={isDark ? "bg-zinc-800 text-zinc-100" : "bg-white text-zinc-900"}>
                  Price: Low to High
                </option>
                <option value="price-desc" className={isDark ? "bg-zinc-800 text-zinc-100" : "bg-white text-zinc-900"}>
                  Price: High to Low
                </option>
                <option value="discount" className={isDark ? "bg-zinc-800 text-zinc-100" : "bg-white text-zinc-900"}>
                  Biggest Discount
                </option>
              </select>
            </div>

            {/* Search Input */}
            <div className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 border text-xs font-mono shadow-sm ${isDark ? 'bg-white/5 border-white/10 text-zinc-200' : 'bg-white border-zinc-200 text-zinc-800'}`}>
              <Search className="w-3.5 h-3.5 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collection..."
                aria-label="Search collection"
                className={`bg-transparent placeholder-zinc-400 focus:outline-none w-28 sm:w-36 text-xs ${isDark ? 'text-zinc-200' : 'text-zinc-900'}`}
              />
            </div>
          </div>
        </div>

        {/* 3 Products Grid or Empty Search State */}
        {filteredProducts.length === 0 ? (
          <div className={`flex flex-col items-center justify-center py-16 text-center border border-dashed rounded-2xl ${isDark ? 'border-white/10 bg-white/5' : 'border-zinc-200 bg-white'}`}>
            <div className={`h-14 w-14 rounded-full flex items-center justify-center text-zinc-500 mb-3 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-zinc-100 border border-zinc-200'}`}>
              <Search className="w-6 h-6" />
            </div>
            <h3 className={`text-lg font-bold font-heading ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              No matching drops found
            </h3>
            <p className="text-xs text-zinc-400 mt-1 max-w-sm">
              We couldn&apos;t find any merchandise matching &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('all');
                setSearchQuery('');
              }}
              className={`mt-4 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${isDark ? 'bg-white text-zinc-900 hover:bg-zinc-200' : 'bg-zinc-900 text-white hover:bg-zinc-800'}`}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <MerchProductCard
                key={product.id}
                product={product}
                onAddToCart={(prod, size) => addToCart(prod, size, 1)}
                onQuickView={(prod, initialSize) => {
                  setQuickViewInitialSize(initialSize || 'L');
                  setQuickViewProduct(prod);
                }}
                isWishlisted={wishlist.has(product.id)}
                onToggleWishlist={handleToggleWishlist}
              />
            ))}
          </div>
        )}
      </section>

      {/* 3. FREQUENTLY ASKED QUESTIONS */}
      <MerchFaqSection />

      {/* MODALS & DRAWERS */}
      {/* Quick View PDP Modal */}
      <MerchQuickViewModal
        product={quickViewProduct}
        initialSize={quickViewInitialSize}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(prod, size, qty) => addToCart(prod, size, qty)}
      />

      {/* Comprehensive Size Guide Modal */}
      <MerchSizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      {/* Slide-out Cart & Checkout Drawer */}
      <MerchCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />
    </div>
  );
}

export default MerchClient;
