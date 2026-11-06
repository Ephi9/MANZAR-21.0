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
import { ShoppingBag, Ruler, Filter, ArrowDown, Search, Sparkles } from 'lucide-react';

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

  return (
    <div className={`relative flex min-h-screen w-full flex-col overflow-x-hidden transition-colors duration-500 ${isDark ? 'bg-[#08090C] text-white' : 'bg-[#F4F5F8] text-zinc-900'}`}>
      {/* Dark Checkered Grid Background */}
      <div
        className="pointer-events-none fixed inset-0 z-0 select-none"
        style={{
          backgroundColor: isDark ? '#08090C' : '#F4F5F8',
          backgroundImage: isDark
            ? `
              linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
              repeating-conic-gradient(rgba(255, 255, 255, 0.015) 0% 25%, transparent 0% 50%)
            `
            : `
              linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
              repeating-conic-gradient(rgba(0, 0, 0, 0.012) 0% 25%, transparent 0% 50%)
            `,
          backgroundSize: '32px 32px, 32px 32px, 64px 64px',
        }}
        aria-hidden="true"
      >
        {/* Soft radial depth vignette to focus attention on content */}
        <div className={`absolute inset-0 transition-all duration-500 ${isDark ? 'bg-[radial-gradient(circle_at_center,transparent_20%,#08090C_90%)]' : 'bg-[radial-gradient(circle_at_center,transparent_20%,#F4F5F8_90%)]'}`} />
      </div>

      {/* Top Scrolling Marquee Ticker */}
      <div className="relative z-10 pt-14 sm:pt-16">
        <MerchTicker />
      </div>

      {/* 1. HERO SECTION: 3D Clothing Rail & Stage */}
      <section className="relative flex flex-col items-center justify-between pt-1 pb-2 sm:pb-3 px-4 overflow-hidden min-h-[calc(100svh-5.5rem)] lg:h-[calc(100svh-5.5rem)]">
        {/* Full-scene transparent WebGL Canvas (Cursor-tracking light & floating 3D dust particles) */}
        <Merch3DCanvas />

        {/* Stage Vignettes */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b transition-colors duration-500 z-[2] ${isDark ? 'from-[#08090C] via-[#08090C]/60 to-transparent' : 'from-[#F4F5F8] via-[#F4F5F8]/60 to-transparent'}`}
          aria-hidden="true"
        />
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t transition-colors duration-500 z-[2] ${isDark ? 'from-[#08090C] via-[#08090C]/80 to-transparent' : 'from-[#F4F5F8] via-[#F4F5F8]/80 to-transparent'}`}
          aria-hidden="true"
        />


        {/* Native 3D Clothing Rail — Full-bleed, edge-to-edge on mobile and desktop */}
        <div className="relative z-20 w-full flex flex-col items-center justify-center flex-1 -mt-3.5 sm:-mt-4">
          <ClothingRailHero
            items={RAIL_DEMO_ITEMS}
            hanger="none"
            theme={isDark ? "dark" : "light"}
            caption="Brush along the rail, slide a hanger, lift a piece to see the back."
            autoplay={true}
            action={
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1.5">
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs sm:text-sm font-semibold shadow-lg outline-none transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
                    isDark
                      ? "bg-white text-black shadow-white/10 hover:bg-neutral-200"
                      : "bg-black text-white shadow-black/10 hover:bg-neutral-800"
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Shop the edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs sm:text-sm font-semibold backdrop-blur-md transition-all duration-200 cursor-pointer ${
                    isDark
                      ? "border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/40"
                      : "border-zinc-300 bg-white/80 text-zinc-800 hover:bg-zinc-100 hover:border-zinc-400 shadow-sm"
                  }`}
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
          className={`relative z-20 mt-1 flex items-center gap-1.5 text-[11px] font-mono transition-colors cursor-pointer pb-0.5 ${isDark ? "text-zinc-400 hover:text-white" : "text-zinc-600 hover:text-zinc-900"}`}
        >
          <span>Explore All 3 Drops Below</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </button>
      </section>

      {/* 2. PRODUCT CATALOG DROPS SECTION */}
      <section id="drops" className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16 scroll-mt-32 sm:scroll-mt-36">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-white/10 pb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-orange-400 font-bold mb-1">
              <span>EXCLUSIVE LINEUP</span>
              <span className="text-white/30">✦</span>
              <span>3 LIMITED PIECES</span>
              <span className="text-white/30">✦</span>
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <Sparkles className="w-3 h-3" />
                10% OFF ON ANY 3 T-SHIRTS
              </span>
            </div>
            <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight font-heading ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              The 21.0 Collection
            </h2>
            <p className={`text-xs sm:text-sm mt-1 max-w-md ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Each piece is crafted from premium ring-spun cotton and heavy fleece with custom festival typography.
            </p>
          </div>

          {/* Sort & Search Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 rounded-xl bg-white/5 px-3 py-1.5 border border-white/10 text-xs font-mono text-zinc-300">
              <Filter className="w-3.5 h-3.5 text-zinc-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort collection drops"
                className="bg-transparent text-white focus:outline-none cursor-pointer"
              >
                <option value="featured" className="bg-[#0f1118]">
                  Featured Lineup
                </option>
                <option value="price-asc" className="bg-[#0f1118]">
                  Price: Low to High
                </option>
                <option value="price-desc" className="bg-[#0f1118]">
                  Price: High to Low
                </option>
                <option value="discount" className="bg-[#0f1118]">
                  Biggest Discount
                </option>
              </select>
            </div>

            {/* Search Input */}
            <div className="flex items-center gap-1.5 rounded-xl bg-white/5 px-3 py-1.5 border border-white/10 text-xs font-mono text-zinc-300">
              <Search className="w-3.5 h-3.5 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collection..."
                aria-label="Search collection"
                className="bg-transparent text-white placeholder-zinc-500 focus:outline-none w-28 sm:w-36 text-xs"
              />
            </div>
          </div>
        </div>

        {/* Festival Offer Banner: 10% Off on Any 3 T-Shirts */}
        <div className="mb-8 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-amber-500/10 to-orange-500/10 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md shadow-lg shadow-emerald-500/5">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                  Festival Bulk Perk
                </span>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-300">
                  AUTOMATIC 10% OFF
                </span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                Get 10% OFF when you shop any 3 T-shirts!
              </p>
              <p className="text-xs text-zinc-400">
                Mix and match any designs and sizes — 10% discount applies automatically in your bag.
              </p>
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="text-xs font-mono font-bold px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>View Bag ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})</span>
            </button>
          </div>
        </div>

        {/* 3 Products Grid or Empty Search State */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-white/10 rounded-2xl bg-white/[0.01]">
            <div className="h-14 w-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 mb-3">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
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
              className="mt-4 px-4 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-zinc-200 transition-colors cursor-pointer"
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
