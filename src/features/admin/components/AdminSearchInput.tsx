'use client';

import React from 'react';
import { Search } from 'lucide-react';

export interface AdminSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function AdminSearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  className = 'w-full pl-9 pr-3 py-1.5 bg-[#0C0F17] border border-slate-800 rounded-lg text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-600 transition-colors',
}: AdminSearchInputProps) {
  return (
    <div className="relative flex-1">
      <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={className}
      />
    </div>
  );
}

export default AdminSearchInput;
