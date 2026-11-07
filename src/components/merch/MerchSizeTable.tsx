'use client';

import React from 'react';
import type { SizeMeasurement } from '@/data/merch-data';

interface MerchSizeTableProps {
  chart: SizeMeasurement[];
  unit: 'inches' | 'cm';
  onUnitChange: (unit: 'inches' | 'cm') => void;
  selectedSize?: string;
  showSleeve?: boolean;
  compact?: boolean;
}

export function MerchSizeTable({
  chart,
  unit,
  onUnitChange,
  selectedSize,
  showSleeve = false,
  compact = false,
}: MerchSizeTableProps) {
  const padClass = compact ? 'p-2' : 'p-3';

  return (
    <div className="space-y-3">
      {/* Unit Switcher */}
      <div className="flex items-center justify-between">
        <span className="text-zinc-400 font-mono text-[11px] uppercase tracking-wider font-bold">
          GARMENT MEASUREMENTS ({unit.toUpperCase()})
        </span>
        <div className="flex items-center rounded-lg bg-white/5 p-0.5 border border-white/10 font-mono text-xs">
          <button
            type="button"
            onClick={() => onUnitChange('inches')}
            className={`px-3 py-1 rounded cursor-pointer transition-colors ${
              unit === 'inches' ? 'bg-orange-500 text-white font-bold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Inches
          </button>
          <button
            type="button"
            onClick={() => onUnitChange('cm')}
            className={`px-3 py-1 rounded cursor-pointer transition-colors ${
              unit === 'cm' ? 'bg-orange-500 text-white font-bold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            CM
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className={`w-full text-left font-mono ${compact ? 'text-[11px]' : 'text-xs'}`}>
          <thead className="bg-white/5 text-zinc-400 border-b border-white/10">
            <tr>
              <th className={padClass}>Size</th>
              <th className={padClass}>Chest</th>
              <th className={padClass}>Length</th>
              <th className={padClass}>Shoulder</th>
              {showSleeve && <th className={padClass}>Sleeve</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {chart.map((row) => {
              const isSelected = selectedSize === row.size;
              return (
                <tr
                  key={row.size}
                  className={`transition-colors ${
                    isSelected ? 'bg-orange-500/15 font-bold text-white' : 'hover:bg-white/2 text-zinc-300'
                  }`}
                >
                  <td className={`${padClass} font-bold text-white`}>{row.size}</td>
                  <td className={padClass}>
                    {unit === 'inches' ? `${row.chestInches}"` : `${row.chestCm} cm`}
                  </td>
                  <td className={padClass}>
                    {unit === 'inches' ? `${row.lengthInches}"` : `${row.lengthCm} cm`}
                  </td>
                  <td className={padClass}>
                    {unit === 'inches' ? `${row.shoulderInches}"` : `${row.shoulderCm} cm`}
                  </td>
                  {showSleeve && (
                    <td className={padClass}>
                      {unit === 'inches' ? `${row.sleeveInches}"` : `${row.sleeveCm} cm`}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
