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
import { MerchTrustBar } from '@/components/merch/MerchTrustBar';
import { MerchProductCard } from '@/components/merch/MerchProductCard';
import { MerchQuickViewModal } from '@/components/merch/MerchQuickViewModal';
import { MerchBundleOffer } from '@/components/merch/MerchBundleOffer';
import { MerchCartDrawer, CartItem } from '@/components/merch/MerchCartDrawer';
import { MerchSizeGuideModal } from '@/components/merch/MerchSizeGuideModal';
import { MerchFeatures } from '@/components/merch/MerchFeatures';
import { MerchReviewsSection } from '@/components/merch/MerchReviewsSection';
import { MerchFaqSection } from '@/components/merch/MerchFaqSection';
import { MerchMobileActionBar } from '@/components/merch/MerchMobileActionBar';
import { ShoppingBag, Ruler, Sparkles, Filter, ArrowDown, Search } from 'lucide-react';

// Dynamic import with ssr: false ensures WebGL canvas initializes cleanly on client
const Merch3DCanvas = dynamic(() => import('@/components/merch/Merch3DCanvas'), {
  ssr: false,
});

export function MerchClient() {
  const [selectedPiece, setSelectedPiece] = React.useState<string | null>(null);
  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [quickViewProduct, setQuickViewProduct] = React.useState<MerchProduct | null>(null);
  const [quickViewInitialSize, setQuickViewInitialSize] = React.useState<string>('L');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = React.useState(false);
  const [wishlist, setWishlist] = React.useState<Set<string>>(new Set());

  // Filter & Sort state
  const [categoryFilter, setCategoryFilter] = React.useState<'all' | 'tees' | 'hoodies'>('all');
  const [sortBy, setSortBy] = React.useState<'featured' | 'price-asc' | 'price-desc' | 'discount'>('featured');
  const [searchQuery, setSearchQuery] = React.useState('');

  // Hydrate cart & wishlist from localStorage on client
  React.useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem('manzar_merch_wishlist');
      if (savedWishlist) {
        setWishlist(new Set(JSON.parse(savedWishlist)));
      }
      const savedCart = localStorage.getItem('manzar_merch_cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch {}
  }, []);

  // Cart operations with atomic functional updates
  const handleAddToCart = (product: MerchProduct, size: string, quantity = 1) => {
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
      try {
        localStorage.setItem('manzar_merch_cart', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const handleUpdateQuantity = (productId: string, size: string, quantity: number) => {
    setCartItems((prev) => {
      const updated = prev.map((item) => {
        if (item.product.id === productId && item.size === size) {
          return { ...item, quantity };
        }
        return item;
      });
      try {
        localStorage.setItem('manzar_merch_cart', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const handleRemoveFromCart = (productId: string, size: string) => {
    setCartItems((prev) => {
      const updated = prev.filter(
        (it) => !(it.product.id === productId && it.size === size)
      );
      try {
        localStorage.setItem('manzar_merch_cart', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
    try {
      localStorage.removeItem('manzar_merch_cart');
    } catch {}
  };

  const handleAddBundle = (items: { product: MerchProduct; size: string; quantity: number }[]) => {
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
      try {
        localStorage.setItem('manzar_merch_cart', JSON.stringify(updated));
      } catch {}
      return updated;
    });
    setIsCartOpen(true);
  };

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
    const el = document.getElementById('drops');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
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

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#08090C] text-white">
      {/* Top Scrolling Marquee Ticker */}
      <div className="pt-16 sm:pt-20">
        <MerchTicker />
      </div>

      {/* 1. HERO SECTION: 3D Clothing Rail & Stage */}
      <section className="relative flex flex-col items-center justify-center pt-8 pb-12 px-4 overflow-hidden">
        {/* Full-scene transparent WebGL Canvas (Cursor-tracking light & floating 3D dust particles) */}
        <Merch3DCanvas />

        {/* Stage Vignettes */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#08090C] via-[#08090C]/60 to-transparent z-[2]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#08090C] via-[#08090C]/80 to-transparent z-[2]"
          aria-hidden="true"
        />

        {/* Hero Header Typography */}
        <div className="relative z-20 flex flex-col items-center text-center max-w-3xl mx-auto mb-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-widest text-orange-400 mb-3 shadow-lg">
            <Sparkles className="w-3.5 h-3.5" />
            <span>MANZAR 21.0 OFFICIAL DROP</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight text-white uppercase">
            Festival Streetwear
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-zinc-300 max-w-xl leading-relaxed">
            Drag, tilt, and lift the 3 flagship festival pieces on the interactive rail. Zero advance
            payment — reserve your piece now and collect at the ICT Mumbai Merch Lounge.
          </p>
        </div>

        {/* Native 3D Clothing Rail — Full-bleed, edge-to-edge on mobile and desktop */}
        <div className="relative z-20 w-full flex flex-col items-center justify-center flex-1 my-2">
          <ClothingRailHero
            items={RAIL_DEMO_ITEMS}
            hanger="wood"
            caption="Brush along the rail, slide a hanger, lift a piece to see the back."
            autoplay={true}
            onOpenChange={(idx) => {
              if (idx !== null && RAIL_DEMO_ITEMS[idx]) {
                setSelectedPiece(RAIL_DEMO_ITEMS[idx].id);
              }
            }}
            action={
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-black shadow-lg shadow-white/10 outline-none transition-all duration-200 hover:bg-neutral-200 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Shop the edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:bg-white/10 hover:border-white/40 cursor-pointer"
                >
                  <Ruler className="w-4 h-4 text-orange-400" />
                  <span>Fit & Size Guide</span>
                </button>
              </div>
            }
          />
        </div>

        {selectedPiece && (
          <p className="relative z-20 text-[11px] font-mono text-orange-400/90 mt-1">
            Focus on rail: {MERCH_PRODUCTS.find((p) => p.id === selectedPiece)?.name ?? 'Selected Drop'}
          </p>
        )}

        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={scrollToCatalog}
          className="relative z-20 mt-4 flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <span>Explore All 3 Drops Below</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </button>
      </section>

      {/* 2. VALUE PROPOSITIONS STRIP */}
      <MerchTrustBar />

      {/* 3. PRODUCT CATALOG DROPS SECTION */}
      <section id="drops" className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16 scroll-mt-24">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-orange-400 font-bold mb-1">
              <span>EXCLUSIVE LINEUP</span>
              <span className="text-white/30">✦</span>
              <span>3 LIMITED PIECES</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white font-heading">
              The 21.0 Collection
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-md">
              Each piece is crafted from premium ring-spun cotton and heavy fleece with custom festival typography.
            </p>
          </div>

          {/* Filter Tabs & Sort Dropdown */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Pills */}
            <div className="flex items-center rounded-xl bg-white/5 p-1 border border-white/10 font-mono text-xs">
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                  categoryFilter === 'all'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                All Drops ({MERCH_PRODUCTS.length})
              </button>
              <button
                type="button"
                onClick={() => setCategoryFilter('tees')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                  categoryFilter === 'tees'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Tees (2)
              </button>
              <button
                type="button"
                onClick={() => setCategoryFilter('hoodies')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                  categoryFilter === 'hoodies'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Hoodies (1)
              </button>
            </div>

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
                onAddToCart={(prod, size) => handleAddToCart(prod, size, 1)}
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

      {/* 4. FESTIVAL POWER PACK COMBO DEAL */}
      <MerchBundleOffer onAddBundle={handleAddBundle} />

      {/* 5. CRAFT & MATERIAL HIGHLIGHTS */}
      <MerchFeatures />

      {/* 6. VERIFIED STUDENT REVIEWS & HYPE WALL */}
      <MerchReviewsSection />

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <MerchFaqSection />

      {/* MODALS & DRAWERS */}
      {/* Quick View PDP Modal */}
      <MerchQuickViewModal
        product={quickViewProduct}
        initialSize={quickViewInitialSize}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(prod, size, qty) => handleAddToCart(prod, size, qty)}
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
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {/* Floating Cart Button & Mobile Sticky Bar */}
      <MerchMobileActionBar
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />
    </div>
  );
}

export default MerchClient;
