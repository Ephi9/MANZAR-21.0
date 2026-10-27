'use client';

import React from 'react';

export function extractUniqueVenues(items: Array<{ venue?: string | null }>): string[] {
  const set = new Set<string>();
  for (const item of items) {
    if (item.venue) set.add(item.venue);
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export interface AdminVenueFilterProps {
  value: string;
  onChange: (value: string) => void;
  venues: string[];
  ariaLabel?: string;
  className?: string;
}

export function AdminVenueFilter({
  value,
  onChange,
  venues,
  ariaLabel = 'Filter by venue',
  className = 'px-2.5 py-1.5 bg-[#0C0F17] border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-slate-600',
}: AdminVenueFilterProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={ariaLabel}
      className={className}
    >
      <option value="ALL">All Venues</option>
      {venues.map((v) => (
        <option key={v} value={v}>
          {v.split(',')[0]}
        </option>
      ))}
    </select>
  );
}

export default AdminVenueFilter;
