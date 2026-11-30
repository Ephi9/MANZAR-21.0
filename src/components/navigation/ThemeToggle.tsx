'use client';

import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/features/theme/components/ThemeProvider';

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { colorMode, toggleColorMode } = useTheme();
  const isDark = colorMode === 'dark';

  return (
    <button
      type="button"
      onClick={toggleColorMode}
      data-testid="theme-toggle"
      aria-label={isDark ? 'Switch to bright theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to Bright (Ivory) Theme' : 'Switch to Dark (Black) Theme'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] text-[var(--ink-primary)] hover:border-[#A06932] transition-all cursor-pointer backdrop-blur-md ${
        compact ? 'h-9 w-9 p-0' : 'px-3 py-1.5 text-xs font-mono font-semibold'
      }`}
    >
      {isDark ? (
        <Sun className="w-3.5 h-3.5 text-[#A06932]" aria-hidden="true" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-[#A06932]" aria-hidden="true" />
      )}
      {!compact && <span>{isDark ? 'Bright' : 'Dark'}</span>}
    </button>
  );
}
