'use client';

import * as React from 'react';
import ClothingRailHero from '@/components/ui/product-rail-gallery';
import type { RailGarment } from '@/components/ui/product-rail-gallery';
import {
  ShoppingBag,
  Sparkles,
  Check,
  RotateCcw,
  Info,
  ShieldCheck,
  Ruler,
  X,
  Flame,
  ArrowRight,
  Package,
  Layers,
  ChevronRight,
} from 'lucide-react';

export const MANZAR_MERCH_ITEMS: (RailGarment & {
  category: 'tees' | 'hoodies' | 'knits' | 'shirts';
  priceINR: number;
  inStock: boolean;
  badge?: string;
})[] = [
  {
    id: 'manzar-bone-tee',
    name: "MANZAR '25 Heavyweight Tee · Bone",
    kind: 'tee',
    category: 'tees',
    color: '#EFEBE2',
    tag: '₹799',
    priceINR: 799,
    inStock: true,
    badge: 'Official Signature',
    description:
      '240 GSM 100% combed organic cotton with a tonal embossed MANZAR 21.0 insignia on the chest.',
    details: [
      '240 GSM organic cotton',
      'Boxy drop-shoulder fit',
      'High-density tonal chest embroidery',
      'Pre-shrunk, bio-washed fabric',
    ],
    image:
      'https://cdn.21st.dev/assets/mirror/14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6.webp',
    backImage:
      'https://cdn.21st.dev/assets/mirror/69/69937e656430ae33d950303e0d53051273e5b02189750ef1e7429ec4bbf95e20.webp',
    sideImage:
      'https://cdn.21st.dev/assets/mirror/83/838468c32f16b4acba62e4601276737411156052444712ff2534fefe994a7bed.webp',
  },
  {
    id: 'manzar-obsidian-tee',
    name: 'CCgather Midnight Tee · Obsidian',
    kind: 'tee',
    category: 'tees',
    color: '#101214',
    tag: '₹849',
    priceINR: 849,
    inStock: true,
    badge: 'Bestseller',
    description:
      'Deep obsidian heavyweight tee with high-density gold & neon graphic typography front and back.',
    details: [
      '260 GSM heavyweight cotton',
      'Relaxed streetwear silhouette',
      'Custom metallic screen print',
      'Ribbed collar with reinforced stay',
    ],
    image:
      'https://cdn.21st.dev/assets/mirror/d7/d769f183472d0fd98a7aff2a643593748cd36ef9da1497d9bf6f0d87d1025a9b.webp',
    backImage:
      'https://cdn.21st.dev/assets/mirror/fe/fec6f7e96b198cc5b9aad333ca2c4c10968a746d87f6dc11d9c118607b509058.webp',
    sideImage:
      'https://cdn.21st.dev/assets/mirror/b3/b3b6984ea94b8b8cd19fb15387e89dca457ac0f947115c2a54a33217e4fb4571.webp',
  },
  {
    id: 'oxford-sky',
    name: 'Campus Oxford Shirt · Sky Blue',
    kind: 'shirt',
    category: 'shirts',
    color: '#A3D3EB',
    tag: '₹1,299',
    priceINR: 1299,
    inStock: true,
    badge: 'Heritage',
    description:
      'Structured pale sky oxford button-down tailored with subtle ICT Mumbai monogram crest.',
    details: [
      '100% long-staple oxford cotton',
      'Button-down collar with stay',
      'Dual chest utility pockets',
      'Mother of pearl buttons',
    ],
    image:
      'https://cdn.21st.dev/assets/mirror/47/470a7723cef068f81e8a4c09d1ab3f8630c61b734c2168b10f3858e45efbf31f.webp',
    backImage:
      'https://cdn.21st.dev/assets/mirror/9b/9be14e5dce879756775677e2d82dadc2ad9a1690b7df2f82de360cb3600d0ee5.webp',
    sideImage:
      'https://cdn.21st.dev/assets/mirror/59/5984d5ca60fd1aeee7e688ec33c2219a1c537fcde90d2accab813c13985f8632.webp',
  },
  {
    id: 'cardigan-olive',
    name: 'Chunky Wool Cardigan · Forest Olive',
    kind: 'knit',
    category: 'knits',
    color: '#758151',
    tag: '₹1,899',
    priceINR: 1899,
    inStock: true,
    badge: 'Limited Drop',
    description:
      'Chunky knit cardigan with genuine carved horn buttons and heavyweight ribbed trims.',
    details: [
      'Merino-lambswool blend',
      'Artisanal carved wooden buttons',
      'Deep V-neck silhouette',
      'Extra-thick insulating ribbed hem',
    ],
    image:
      'https://cdn.21st.dev/assets/mirror/58/581b13c5ca241c653dc94d2c8048c92a60f022cfbaaf153261076d3a6655827e.webp',
    backImage:
      'https://cdn.21st.dev/assets/mirror/d9/d9178d906d37268565cf10af3431aee543aacfc73610f7fa7b0fa4758c498cb3.webp',
    sideImage:
      'https://cdn.21st.dev/assets/mirror/de/dee1c529600e0460413f1a9b07a29bedb7ea7dc96181fce5d9d6501231e6e45d.webp',
  },
  {
    id: 'hoodie-heather',
    name: 'Apex Thermal Hoodie · Heather Slate',
    kind: 'hoodie',
    category: 'hoodies',
    color: '#A0A5AB',
    tag: '₹1,699',
    priceINR: 1699,
    inStock: true,
    badge: 'Fest Essential',
    description:
      '400 GSM heavyweight thermal fleece with double-lined hood and reflective festival insignia.',
    details: [
      '400 GSM dense fleece',
      'Seamless kangaroo pocket',
      'Metal-tipped heavy drawcords',
      'Reflective 3M chest logo',
    ],
    image:
      'https://cdn.21st.dev/assets/mirror/51/51750ba098dd622df46695bca781b3f0ec336a36b93b070e638cc04455def6d6.webp',
    backImage:
      'https://cdn.21st.dev/assets/mirror/e7/e75c4ac8fb7f14caae756338a31f81f1437bb312b78e0d7d906e9f956e7968fa.webp',
    sideImage:
      'https://cdn.21st.dev/assets/mirror/a2/a2eb2463d52146c341ede6bb9f6067e917a23eb29b7b1d1d4c40ac084a01c7ce.webp',
  },
  {
    id: 'sweat-lilac',
    name: 'Awaaz Edition Crewneck · Lilac Smoke',
    kind: 'knit',
    category: 'hoodies',
    color: '#CCB2E0',
    tag: '₹1,499',
    priceINR: 1499,
    inStock: true,
    badge: 'Awaaz Exclusive',
    description:
      'Muted lilac brushed crewneck featuring raised 3D puff print calligraphy celebrating ICT culture.',
    details: [
      '400 GSM premium French terry',
      'High-tactile 3D puff print',
      'Comfort-fit raglan sleeves',
      'Ribbed neckline, hem, and cuffs',
    ],
    image:
      'https://cdn.21st.dev/assets/mirror/8e/8e38660e2add9637c27846d9b8d620f2abb228a5a153ccfd7b1c808b6845e1f8.webp',
    backImage:
      'https://cdn.21st.dev/assets/mirror/b9/b9214a6e009ce4b3044595a51ea010c2991PbWWqgKDBDorh525uecKaGZD21FGSoCeR.webp',
    sideImage:
      'https://cdn.21st.dev/assets/mirror/59/591872e42b483c43c1cd08a3ac4d7d40c0b5fa2bc585a36096faded2e696e84e.webp',
  },
  {
    id: 'polo-forest',
    name: 'Pro Fest Piqué Polo · Forest Green',
    kind: 'tee',
    category: 'tees',
    color: '#185B37',
    tag: '₹999',
    priceINR: 999,
    inStock: true,
    badge: 'Classic',
    description:
      'Forest double-piqué polo with contrasting bone collar tipping and gold threaded crest.',
    details: [
      'Double piqué knit texture',
      'Reinforced two-button placket',
      'Antimicrobial breathable weave',
      'ICT Mumbai engraved buttons',
    ],
    image:
      'https://cdn.21st.dev/assets/mirror/19/19fe43cb681195ae227e3164088d86a07a1PbWWqgKDBDorh525uecKaGZD21FGSoCeR.webp',
    backImage:
      'https://cdn.21st.dev/assets/mirror/e0/e095182b1a7f04e600c5662aa871b4c055c294b152586817d84e312c22f744cf.webp',
    sideImage:
      'https://cdn.21st.dev/assets/mirror/00/005a8e10be234bc40917f3153208b8196ba1610c53c987e39942da1f4a7cd808.webp',
  },
  {
    id: 'henley-brick',
    name: 'Rustic Artisan Henley · Terracotta',
    kind: 'knit',
    category: 'knits',
    color: '#B05139',
    tag: '₹949',
    priceINR: 949,
    inStock: true,
    description:
      'Dusty terracotta slub cotton henley with a 3-button antique copper placket.',
    details: [
      'Slub textured organic cotton',
      'Antique copper hardware',
      'Pre-washed vintage patina',
      'Reinforced shoulder seam',
    ],
    image:
      'https://cdn.21st.dev/assets/mirror/84/84aa4b0e21ed11fcbc083647a607b94ee3a6c21cb66c114cfb1dad0792c15499.webp',
    backImage:
      'https://cdn.21st.dev/assets/mirror/01/01c299df56a29afca8dad4a64858bd506667338bfbd0435118e6c3698c7881b3.webp',
    sideImage:
      'https://cdn.21st.dev/assets/mirror/9c/9ca38eeb156aae7d199d3c1ffb7947e395f77d1f094eea006c1b5fbb22352b4e.webp',
  },
  {
    id: 'breton-marine',
    name: 'Nautical Striped Longsleeve · Ink & Bone',
    kind: 'knit',
    category: 'knits',
    color: '#E4DFD3',
    tag: '₹1,099',
    priceINR: 1099,
    inStock: true,
    badge: 'Special Edition',
    description:
      'Classic ink-and-bone Breton stripe long sleeve with an authentic maritime boat neckline.',
    details: [
      '220 GSM heavyweight combed knit',
      'Classic French boat neck',
      'Drop tail with side vents',
      'Woven MANZAR 21.0 hem label',
    ],
    image:
      'https://cdn.21st.dev/assets/mirror/09/096002a95aba7de9c197de4cb5c78cbbe17c1677b19c547cc20c6dbef47a899c.webp',
    backImage:
      'https://cdn.21st.dev/assets/mirror/74/74408a7dbb4f4fc6761ebb8d6ed93187248cddf75e1c2e70d38d04dfdd328776.webp',
    sideImage:
      'https://cdn.21st.dev/assets/mirror/ed/eda3afca537071a80d7d82b3f0d1055b56f1f3263c20772224bae6660bf4072c.webp',
  },
  {
    id: 'oversized-ochre',
    name: 'Streetwear Drop Tee · Ochre Gold',
    kind: 'tee',
    category: 'tees',
    color: '#DE9C31',
    tag: '₹899',
    priceINR: 899,
    inStock: true,
    badge: 'Popular',
    description:
      'Boxy ochre tee with a small chest mark and a massive commemorative back art print.',
    details: [
      '280 GSM heavyweight jersey',
      'Wide boxy skater cut',
      'Full-back festival poster art',
      'Double-needle hem stitch',
    ],
    image:
      'https://cdn.21st.dev/assets/mirror/72/7208c811f54e123dd7b1a5c1c3926f43ca832f6c4c20c45de10671ffd544409d.webp',
    backImage:
      'https://cdn.21st.dev/assets/mirror/d3/d356989b7bc741c5cfc94x5U5QpXi4pNnDK9hpmZnV1gYNw78Ns1NWn5KtK5sksc.webp',
    sideImage:
      'https://cdn.21st.dev/assets/mirror/bf/bf94beeafb21f9cb21aa45057a67dc8a2e23ba95c7ac0f79dd27ba3ce4a1230c.webp',
  },
];

type CategoryFilter = 'all' | 'tees' | 'hoodies' | 'knits' | 'shirts';

export function MerchClient() {
  const [selectedCategory, setSelectedCategory] = React.useState<CategoryFilter>('all');
  const [autoplay, setAutoplay] = React.useState<boolean>(true);
  const [preorderItem, setPreorderItem] = React.useState<(typeof MANZAR_MERCH_ITEMS)[0] | null>(null);
  const [selectedSize, setSelectedSize] = React.useState<string>('L');
  const [quantity, setQuantity] = React.useState<number>(1);
  const [showConfirmation, setShowConfirmation] = React.useState<boolean>(false);
  const [showSizeGuide, setShowSizeGuide] = React.useState<boolean>(false);

  // Filtered rail items
  const filteredItems = React.useMemo(() => {
    if (selectedCategory === 'all') return MANZAR_MERCH_ITEMS;
    return MANZAR_MERCH_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handlePreorderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmation(true);
    setTimeout(() => {
      setShowConfirmation(false);
      setPreorderItem(null);
      setQuantity(1);
    }, 3200);
  };

  const scrollToRail = () => {
    const railEl = document.getElementById('clothing-rail-section');
    if (railEl) {
      railEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] selection:bg-amber-500 selection:text-black">
      {/* Ambient background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-to-b from-amber-500/10 via-orange-500/5 to-transparent blur-3xl opacity-70" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-amber-600/5 blur-3xl rounded-full" />
        <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-orange-600/5 blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 pt-24 sm:pt-28 pb-20">
        {/* Hero Header Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-mono tracking-wider mb-4 shadow-[0_0_20px_rgba(245,158,11,0.15)] animate-fade-slide-in-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>OFFICIAL MERCHANDISE · MANZAR 21.0</span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="hidden sm:inline text-white/70">ICT MUMBAI</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-heading text-white max-w-4xl mx-auto leading-tight sm:leading-none">
            Wear the Energy.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200">
              Own the Legacy.
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            Crafted for creators and dreamers. Slide the interactive 3D clothing rail to inspect the official MANZAR 21.0 collection with 360° views, custom embroideries, and heavyweight cuts.
          </p>

          {/* Interactive Controls & Category Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {[
              { id: 'all', label: 'All Garments' },
              { id: 'tees', label: 'Tees & Polos' },
              { id: 'hoodies', label: 'Hoodies & Fleece' },
              { id: 'knits', label: 'Knitwear & Henleys' },
              { id: 'shirts', label: 'Oxford Shirts' },
            ].map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`cat-filter-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id as CategoryFilter)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                    active
                      ? 'bg-amber-400 text-black border-amber-400 font-semibold shadow-[0_0_15px_rgba(245,158,11,0.3)] scale-105'
                      : 'bg-white/5 text-neutral-300 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}

            {/* Autoplay & Guide buttons */}
            <div className="flex items-center gap-2 pl-2">
              <button
                id="toggle-autoplay-btn"
                onClick={() => setAutoplay((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono transition-colors border ${
                  autoplay
                    ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                    : 'bg-white/5 text-neutral-400 border-white/10'
                }`}
                title="Toggle rail carousel rotation"
              >
                <span className={`w-2 h-2 rounded-full ${autoplay ? 'bg-emerald-400 animate-pulse' : 'bg-neutral-500'}`} />
                <span>{autoplay ? 'Rotation ON' : 'Rotation OFF'}</span>
              </button>

              <button
                id="open-size-guide-btn"
                onClick={() => setShowSizeGuide(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-neutral-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Ruler className="w-3.5 h-3.5 text-amber-400" />
                <span>Size Guide</span>
              </button>
            </div>
          </div>
        </div>

        {/* The Hero Clothing Rail Section */}
        <section
          id="clothing-rail-section"
          aria-label="Interactive Clothing Rail Gallery"
          className="relative max-w-7xl mx-auto px-2 sm:px-4 mb-16"
        >
          <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/40 backdrop-blur-2xl p-2 sm:p-6 shadow-2xl relative overflow-hidden">
            {/* Ambient rail glow */}
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-amber-400/[0.08] to-transparent pointer-events-none" />

            {/* Helpful UI microhint */}
            <div className="flex items-center justify-between px-3 py-2 text-xs text-neutral-400 font-mono border-b border-white/5 mb-2">
              <div className="flex items-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>Slide along rail · Click garment to flip & view specs</span>
              </div>
              <span className="text-amber-400/80 hidden sm:inline">
                {filteredItems.length} styles on the rail
              </span>
            </div>

            {/* The Clothing Rail Hero Component */}
            <ClothingRailHero
              items={filteredItems}
              hanger="wood"
              eyebrow="MANZAR 21.0 · FESTIVAL EDIT"
              heading="A clothing rail you can handle, right on the page."
              caption="Slide a hanger, rotate front & back, or tap to open the full inspection modal."
              autoplay={autoplay}
              interval={4200}
              action={
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPreorderItem(filteredItems[0])}
                    className="rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-2.5 text-sm font-semibold text-black shadow-lg shadow-amber-500/20 outline-none transition-all duration-200 hover:scale-105 hover:shadow-amber-500/30 active:scale-95"
                  >
                    Pre-Order This Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const gridEl = document.getElementById('merch-grid');
                      if (gridEl) gridEl.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="rounded-full bg-white/10 hover:bg-white/15 px-5 py-2.5 text-sm font-medium text-white border border-white/10 transition-colors"
                  >
                    View All Details
                  </button>
                </div>
              }
            />
          </div>
        </section>

        {/* Quality Badges / Highlights */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur hover:border-amber-400/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-3">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-white text-base">Heavyweight 240-400 GSM</h3>
              <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                Structured, thick organic cotton and brushed fleece that maintains crisp shape wash after wash.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur hover:border-amber-400/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-3">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-white text-base">3D High-Density Prints</h3>
              <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                Tactile puff prints, metallic foils, and precision computerized embroidery celebrating MANZAR.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur hover:border-amber-400/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-3">
                <Package className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-white text-base">Campus Express Pickup</h3>
              <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                Fast-track booth at ICT Mumbai Quadrangle. Show your confirmation QR to pick up with zero queue.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur hover:border-amber-400/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-white text-base">Size Guarantee & Swaps</h3>
              <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                Need to change sizes on festival day? On-spot exchanges available at the Merch Helpdesk.
              </p>
            </div>
          </div>
        </section>

        {/* Collection Catalogue Grid */}
        <section id="merch-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-amber-400 mb-1">
                <Flame className="w-3.5 h-3.5" />
                <span>Full Catalogue</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                All 10 Festival Pieces
              </h2>
            </div>
            <p className="text-sm text-neutral-400 max-w-md">
              Each piece is produced in limited quantities for MANZAR 21.0. Select any item to view details or secure your size via pre-order.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                id={`card-${item.id}`}
                className="group rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-400/40 transition-all duration-300 flex flex-col overflow-hidden hover:shadow-[0_10px_30px_rgba(245,158,11,0.1)] hover:-translate-y-1"
              >
                {/* Image showcase container with hover flip */}
                <div className="relative aspect-[4/5] bg-neutral-900/80 p-6 flex items-center justify-center overflow-hidden border-b border-white/5">
                  {item.badge && (
                    <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-400 text-black shadow-md font-mono">
                      {item.badge}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 z-20 px-2 py-0.5 rounded-md text-[11px] font-mono text-white/70 bg-black/50 border border-white/10 backdrop-blur">
                    {item.tag}
                  </span>

                  {/* Primary front image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Quick hover action bar */}
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={scrollToRail}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/20 text-white backdrop-blur hover:bg-white/30 transition-colors"
                    >
                      Inspect on Rail
                    </button>
                    <button
                      onClick={() => setPreorderItem(item)}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-400 text-black hover:bg-amber-300 transition-colors shadow-md"
                    >
                      Pre-Order
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-lg text-white group-hover:text-amber-300 transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-400 line-clamp-2">
                      {item.description}
                    </p>

                    {/* Spec tags */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.details?.slice(0, 3).map((detail, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-neutral-300 border border-white/10"
                        >
                          {detail}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-neutral-400 block font-mono">Price</span>
                      <span className="text-lg font-bold text-white font-mono">{item.tag}</span>
                    </div>

                    <button
                      id={`preorder-btn-${item.id}`}
                      onClick={() => setPreorderItem(item)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 text-black hover:bg-amber-300 transition-colors shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                    >
                      <span>Pre-Order</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pre-order & Pick-up Instructions */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 mb-24">
          <div className="rounded-3xl border border-amber-400/20 bg-gradient-to-br from-amber-500/10 via-black to-black p-6 sm:p-10 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl" />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-mono mb-4">
              <Info className="w-3.5 h-3.5" />
              <span>HOW CAMPUS PICKUP WORKS</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Secure Your Size in 3 Simple Steps
            </h2>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col">
                <span className="text-amber-400 font-mono text-xl font-bold mb-2">01.</span>
                <h4 className="text-white font-semibold text-sm">Select & Reserve Online</h4>
                <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                  Choose your size and submit a pre-order token without any upfront surge pricing.
                </p>
              </div>

              <div className="flex flex-col">
                <span className="text-amber-400 font-mono text-xl font-bold mb-2">02.</span>
                <h4 className="text-white font-semibold text-sm">Get Confirmation Pass</h4>
                <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                  Receive your reservation code via your MANZAR account dashboard and registered email.
                </p>
              </div>

              <div className="flex flex-col">
                <span className="text-amber-400 font-mono text-xl font-bold mb-2">03.</span>
                <h4 className="text-white font-semibold text-sm">Pick up at Quadrangle</h4>
                <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                  Head to the ICT Mumbai Central Quadrangle Merch Desk during fest hours to collect.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 mb-16">
          <h2 className="text-xl sm:text-2xl font-bold text-white text-center font-heading mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {[
              {
                q: 'Can I purchase merchandise on-spot during the festival?',
                a: 'Yes, a limited quantity of merch will be sold at the Merch Desk. However, popular sizes (M & L) and limited drops sell out quickly, so pre-ordering is strongly recommended.',
              },
              {
                q: 'What if the size I ordered does not fit?',
                a: 'We keep a dedicated size-exchange buffer at the festival desk. Simply try on your piece at collection, and our crew will swap it for another size on the spot if available.',
              },
              {
                q: 'Can non-ICT students buy MANZAR 21.0 merchandise?',
                a: 'Yes! Merchandise is open to all attendees, alumni, participants, and festival guests.',
              },
              {
                q: 'What payment modes are accepted at the pickup counter?',
                a: 'UPI (GPay, PhonePe, Paytm), Credit/Debit cards, and Cash are accepted at the official festival counters.',
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group rounded-xl border border-white/10 bg-white/[0.02] p-4 open:bg-white/[0.04] transition-colors"
              >
                <summary className="font-medium text-white cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                  <span>{faq.q}</span>
                  <ChevronRight className="w-4 h-4 text-amber-400 transition-transform group-open:rotate-90 flex-shrink-0 ml-2" />
                </summary>
                <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      {/* Pre-Order Modal / Drawer */}
      {preorderItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-slide-in-1">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#121214] border border-amber-400/30 p-6 sm:p-8 shadow-2xl overflow-hidden">
            <button
              onClick={() => setPreorderItem(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {showConfirmation ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-white font-heading">
                  Pre-Order Reserved!
                </h3>
                <p className="mt-2 text-sm text-neutral-300 max-w-sm mx-auto">
                  Your reservation for{' '}
                  <span className="text-amber-400 font-semibold">{preorderItem.name}</span>{' '}
                  (Size {selectedSize}, Qty {quantity}) has been placed.
                </p>
                <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-neutral-400">
                  Collect and pay at the Quadrangle Merch Desk during fest days.
                </div>
              </div>
            ) : (
              <form onSubmit={handlePreorderSubmit}>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-mono mb-2">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>PRE-ORDER RESERVATION</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                  {preorderItem.name}
                </h3>
                <p className="mt-1 text-xs text-neutral-400">
                  {preorderItem.description}
                </p>

                <div className="mt-4 flex items-center gap-4 p-3 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="w-16 h-20 bg-neutral-900 rounded-xl overflow-hidden flex items-center justify-center p-1 border border-white/5">
                    <img
                      src={preorderItem.image}
                      alt={preorderItem.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 font-mono">Price per piece</span>
                    <div className="text-xl font-bold text-white font-mono">
                      {preorderItem.tag}
                    </div>
                    <span className="text-[11px] text-emerald-400 font-mono">
                      ● Guaranteed size hold
                    </span>
                  </div>
                </div>

                {/* Size Selection */}
                <div className="mt-5">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold text-neutral-300 font-mono uppercase">
                      Select Size
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowSizeGuide(true)}
                      className="text-xs text-amber-400 hover:underline"
                    >
                      Size Chart
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 rounded-xl text-xs font-bold font-mono transition-all border ${
                          selectedSize === size
                            ? 'bg-amber-400 text-black border-amber-400 shadow-md'
                            : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-300 font-mono uppercase">
                    Quantity
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
                    >
                      -
                    </button>
                    <span className="font-mono font-bold text-white text-sm w-4 text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                      className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  id="confirm-preorder-submit"
                  className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 font-bold text-black text-sm hover:shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  Confirm Pre-Order Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-3xl bg-[#121214] border border-white/15 p-6 shadow-2xl">
            <button
              onClick={() => setShowSizeGuide(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-neutral-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-300 text-xs font-mono mb-2">
              <Ruler className="w-3.5 h-3.5" />
              <span>SIZE SPECIFICATIONS</span>
            </div>

            <h3 className="text-xl font-bold text-white font-heading">
              Garment Measurement Chart
            </h3>
            <p className="mt-1 text-xs text-neutral-400">
              Measurements in inches. Boxy relaxed festival fit.
            </p>

            <div className="mt-4 border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-white/10 text-amber-300">
                  <tr>
                    <th className="p-2.5">Size</th>
                    <th className="p-2.5">Chest</th>
                    <th className="p-2.5">Length</th>
                    <th className="p-2.5">Shoulder</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-neutral-300">
                  <tr>
                    <td className="p-2.5 font-bold text-white">S</td>
                    <td className="p-2.5">40"</td>
                    <td className="p-2.5">27"</td>
                    <td className="p-2.5">18.5"</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-white">M</td>
                    <td className="p-2.5">42"</td>
                    <td className="p-2.5">28"</td>
                    <td className="p-2.5">19.5"</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-white">L</td>
                    <td className="p-2.5">44"</td>
                    <td className="p-2.5">29"</td>
                    <td className="p-2.5">20.5"</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-white">XL</td>
                    <td className="p-2.5">46"</td>
                    <td className="p-2.5">30"</td>
                    <td className="p-2.5">21.5"</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-white">XXL</td>
                    <td className="p-2.5">48"</td>
                    <td className="p-2.5">31"</td>
                    <td className="p-2.5">22.5"</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <button
              onClick={() => setShowSizeGuide(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-white/10 text-white font-medium text-xs hover:bg-white/20 transition-colors"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
