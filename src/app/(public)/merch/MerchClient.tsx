'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import ClothingRailHero from '@/components/ui/product-rail-gallery';
import { RAIL_DEMO_ITEMS } from '@/components/ui/product-rail-demo';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Check, X } from 'lucide-react';

// Dynamic import with ssr: false ensures WebGL canvas initializes cleanly on client
const Merch3DCanvas = dynamic(() => import('@/components/merch/Merch3DCanvas'), {
  ssr: false,
});

export function MerchClient() {
  const [selectedPiece, setSelectedPiece] = React.useState<string | null>(null);
  const [isPreorderOpen, setIsPreorderOpen] = React.useState(false);
  const [selectedSize, setSelectedSize] = React.useState('L');
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({ name: '', roll: '', email: '', phone: '' });

  const activeItem = React.useMemo(() => {
    return RAIL_DEMO_ITEMS.find((it) => it.id === selectedPiece) ?? RAIL_DEMO_ITEMS[0];
  }, [selectedPiece]);

  const handleOpenPreorder = (item = activeItem) => {
    setSelectedPiece(item.id);
    setIsSubmitted(false);
    setIsPreorderOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsPreorderOpen(false);
      setIsSubmitted(false);
    }, 2400);
  };

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden bg-[#08090C] text-white pt-16 pb-4 sm:pt-20 sm:pb-6 select-none">
      {/* Full-scene transparent WebGL Canvas (Cursor-tracking light & floating 3D dust particles) */}
      <Merch3DCanvas />

      {/* Atmospheric Stage Vignettes */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#08090C] via-[#08090C]/60 to-transparent z-[2]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08090C] via-[#08090C]/80 to-transparent z-[2]"
        aria-hidden="true"
      />

      {/* Native 3D Clothing Rail — Full-bleed, edge-to-edge on mobile and desktop */}
      <div className="relative z-20 w-full flex flex-col items-center justify-center flex-1 my-auto">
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
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleOpenPreorder()}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-black shadow-lg shadow-white/10 outline-none transition-all duration-200 hover:bg-neutral-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop the edit</span>
              </button>
            </div>
          }
        />
      </div>

      {/* Pre-order Interest Modal */}
      <AnimatePresence>
        {isPreorderOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPreorderOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="relative w-full max-w-lg rounded-2xl bg-[#0f1117] border border-white/15 p-6 sm:p-8 shadow-2xl text-white z-10"
            >
              <button
                type="button"
                onClick={() => setIsPreorderOpen(false)}
                className="absolute right-5 top-5 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {isSubmitted ? (
                <div className="py-8 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mb-4">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold font-stencil">RESERVATION CONFIRMED</h3>
                  <p className="mt-2 text-sm text-zinc-400 max-w-xs">
                    Your {activeItem.name} ({selectedSize}) has been reserved. Details have been sent to your email.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-2xl font-bold text-white font-stencil">{activeItem.name}</h3>
                    {activeItem.description && (
                      <p className="text-sm text-zinc-400 mt-1 leading-relaxed">{activeItem.description}</p>
                    )}
                    <div className="mt-2.5 flex items-baseline gap-2.5 font-mono">
                      <span className="text-2xl font-bold text-white">{activeItem.tag}</span>
                      {activeItem.originalPrice && (
                        <span className="text-sm text-zinc-400 line-through">{activeItem.originalPrice}</span>
                      )}
                      {activeItem.discount && (
                        <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
                          {activeItem.discount}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Size Selector */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-2">
                      Select Size
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                      {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`py-2 rounded-lg font-mono text-xs font-bold transition-all ${
                            selectedSize === sz
                              ? 'bg-white text-black ring-2 ring-white shadow-md'
                              : 'bg-white/5 border border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="space-y-3 pt-1">
                    <div>
                      <label className="block text-[11px] font-mono text-zinc-400 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Aryan Sharma"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white/40"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-mono text-zinc-400 mb-1">Email ID</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="student@ictmumbai.edu.in"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white/40"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono text-zinc-400 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-black/40 border border-white/10 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white/40"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-white text-black font-bold text-sm uppercase tracking-widest transition-all duration-300 hover:bg-zinc-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer mt-2"
                  >
                    Confirm Drop Reservation
                  </button>

                  <p className="text-[10px] text-center text-zinc-500 font-mono">
                    Zero upfront charge · Pay & pick up at the MANZAR Merchandise Lounge, ICT Mumbai.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default MerchClient;
