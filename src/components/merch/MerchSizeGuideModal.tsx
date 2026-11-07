'use client';

import { useState } from 'react';
import { Ruler, Sparkles, Check } from 'lucide-react';
import { TEE_SIZE_CHART, HOODIE_SIZE_CHART } from '@/data/merch-data';
import { MerchModalShell } from '@/components/merch/MerchModalShell';
import { MerchSizeTable } from '@/components/merch/MerchSizeTable';

interface MerchSizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MerchSizeGuideModal({ isOpen, onClose }: MerchSizeGuideModalProps) {
  const selectedCategory: 'tees' | 'hoodies' = 'tees';
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  const currentChart = selectedCategory === 'tees' ? TEE_SIZE_CHART : HOODIE_SIZE_CHART;

  return (
    <MerchModalShell
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy="size-guide-modal-title"
      maxWidthClass="max-w-2xl"
      closeLabel="Close size guide"
    >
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

      {/* Category Badge */}
      <div className="mt-5 mb-2 font-mono text-xs">
        <div className="inline-flex px-4 py-1.5 rounded-lg font-bold bg-white text-black shadow-sm items-center gap-1.5">
          <span>Oversized Tees (180 GSM Exclusive Standard)</span>
        </div>
      </div>

      {/* Size Chart Table & Unit Toggle */}
      <div className="mt-3">
        <MerchSizeTable
          chart={currentChart}
          unit={unit}
          onUnitChange={setUnit}
          showSleeve
        />
      </div>

            {/* Measuring Tips */}
            <div className="mt-5 rounded-xl border border-white/10 bg-white/2 p-4 text-xs space-y-2">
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

      {/* Size Fit Assurance */}
      <div className="mt-4 flex items-center gap-2 text-[11px] text-zinc-400 font-mono">
        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>Use the measurements above to ensure your preferred oversized streetwear fit!</span>
      </div>
    </MerchModalShell>
  );
}

export default MerchSizeGuideModal;
