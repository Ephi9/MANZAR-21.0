'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Ruler, Sparkles, Check } from 'lucide-react';
import { TEE_SIZE_CHART, HOODIE_SIZE_CHART } from '@/data/merch-data';

interface MerchSizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MerchSizeGuideModal({ isOpen, onClose }: MerchSizeGuideModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<'tees' | 'hoodies'>('tees');
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  // Keyboard Escape listener & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  const currentChart = selectedCategory === 'tees' ? TEE_SIZE_CHART : HOODIE_SIZE_CHART;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-modal-title"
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

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-[#0f1118] p-5 sm:p-8 text-white shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close size guide"
              className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-zinc-300 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider font-bold">
              <Ruler className="w-4 h-4" />
              <span>Official Fit & Measurement Spec</span>
            </div>

            <h3
              id="size-guide-modal-title"
              className="text-xl sm:text-2xl font-bold font-heading text-white mt-1"
            >
              MANZAR 21.0 Streetwear Size Guide
            </h3>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              All pieces are intentionally cut with a modern relaxed streetwear silhouette. If you prefer a snug fit, consider sizing down one step.
            </p>

            {/* Category Toggle & Unit Toggle */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div className="flex gap-2 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('tees')}
                  className={`px-4 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                    selectedCategory === 'tees'
                      ? 'bg-white text-black shadow-sm'
                      : 'bg-white/5 text-zinc-400 hover:text-white'
                  }`}
                >
                  Oversized Tees (240 GSM)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('hoodies')}
                  className={`px-4 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                    selectedCategory === 'hoodies'
                      ? 'bg-white text-black shadow-sm'
                      : 'bg-white/5 text-zinc-400 hover:text-white'
                  }`}
                >
                  Heavy Fleece Hoodies (400 GSM)
                </button>
              </div>

              <div className="flex items-center rounded-lg bg-white/5 p-0.5 border border-white/10 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setUnit('inches')}
                  className={`px-3 py-1 rounded cursor-pointer ${
                    unit === 'inches' ? 'bg-orange-500 text-white font-bold' : 'text-zinc-400'
                  }`}
                >
                  Inches
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('cm')}
                  className={`px-3 py-1 rounded cursor-pointer ${
                    unit === 'cm' ? 'bg-orange-500 text-white font-bold' : 'text-zinc-400'
                  }`}
                >
                  CM
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-white/5 text-zinc-400 border-b border-white/10">
                  <tr>
                    <th className="p-3">Size</th>
                    <th className="p-3">Chest Width</th>
                    <th className="p-3">Body Length</th>
                    <th className="p-3">Shoulder Span</th>
                    <th className="p-3">Sleeve Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {currentChart.map((row) => (
                    <tr key={row.size} className="hover:bg-white/[0.02]">
                      <td className="p-3 font-bold text-white text-sm">{row.size}</td>
                      <td className="p-3 text-zinc-300">
                        {unit === 'inches' ? `${row.chestInches}"` : `${row.chestCm} cm`}
                      </td>
                      <td className="p-3 text-zinc-300">
                        {unit === 'inches' ? `${row.lengthInches}"` : `${row.lengthCm} cm`}
                      </td>
                      <td className="p-3 text-zinc-300">
                        {unit === 'inches' ? `${row.shoulderInches}"` : `${row.shoulderCm} cm`}
                      </td>
                      <td className="p-3 text-zinc-300">
                        {unit === 'inches' ? `${row.sleeveInches}"` : `${row.sleeveCm} cm`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Measuring Tips */}
            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs space-y-2">
              <h4 className="font-bold text-white flex items-center gap-1.5 font-mono">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                <span>How To Measure Your Best Fitting Garment:</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-zinc-400 text-[11px] leading-relaxed">
                <div>
                  <strong className="text-zinc-200 block">1. Chest:</strong> Measure straight across 1 inch below the armpits, then double the measurement.
                </div>
                <div>
                  <strong className="text-zinc-200 block">2. Length:</strong> Measure from highest point of the shoulder down to the bottom hem.
                </div>
                <div>
                  <strong className="text-zinc-200 block">3. Shoulder:</strong> Measure straight across from the left shoulder seam to the right shoulder seam.
                </div>
              </div>
            </div>

            {/* Guarantee */}
            <div className="mt-4 flex items-center gap-2 text-[11px] text-zinc-400 font-mono">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Unsure about your size? We keep exchange inventory at the ICT Mumbai Fest Lounge!</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default MerchSizeGuideModal;
