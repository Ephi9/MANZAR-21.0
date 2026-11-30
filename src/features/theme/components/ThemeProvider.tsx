'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { ManzarTheme } from '../types';
import { DEFAULT_THEME } from '../presets';
import { applyTheme } from '../engine';

export type PerformanceMode = 'cinematic' | 'balanced' | 'performance';
export type ColorMode = 'dark' | 'light';

interface ThemeContextType {
  theme: ManzarTheme;
  setTheme: (theme: ManzarTheme) => void;
  performanceMode: PerformanceMode;
  setPerformanceMode: (mode: PerformanceMode) => void;
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
}

const COLOR_MODE_STORAGE_KEY = 'manzar_color_mode';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  initialTheme?: ManzarTheme;
}

function syncColorModeToDom(mode: ColorMode) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', mode === 'dark');
  root.classList.toggle('light', mode === 'light');
  root.dataset.theme = mode;
}

export function ThemeProvider({ children, initialTheme = DEFAULT_THEME }: ThemeProviderProps) {
  const [baseTheme, setBaseTheme] = useState<ManzarTheme>(initialTheme);
  const [performanceMode, setPerformanceMode] = useState<PerformanceMode>('cinematic');
  const [colorMode, setColorModeState] = useState<ColorMode>('dark');
  const [activeTheme, setActiveTheme] = useState<ManzarTheme>(baseTheme);

  // Hydrate persisted Bright/Dark preference on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(COLOR_MODE_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        setColorModeState(saved);
        syncColorModeToDom(saved);
        return;
      }
    } catch {
      // ignore storage access issues
    }
    syncColorModeToDom('dark');
  }, []);

  const setColorMode = useCallback((mode: ColorMode) => {
    setColorModeState(mode);
    syncColorModeToDom(mode);
    try {
      localStorage.setItem(COLOR_MODE_STORAGE_KEY, mode);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleColorMode = useCallback(() => {
    setColorModeState((prev) => {
      const next: ColorMode = prev === 'dark' ? 'light' : 'dark';
      syncColorModeToDom(next);
      try {
        localStorage.setItem(COLOR_MODE_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const adjustThemeForPerformance = (theme: ManzarTheme, mode: PerformanceMode): ManzarTheme => {
      const adjusted = { ...theme };

      if (mode === 'performance') {
        adjusted.grainEnabled = false;
        adjusted.particleDensity = 0;
        adjusted.threeDEnabled = false;
        adjusted.glowIntensity = 0;
        adjusted.blurIntensity = 0;
        adjusted.parallaxEnabled = false;
        adjusted.scrollEffects = false;
        adjusted.hoverEffects = false;
      } else if (mode === 'balanced') {
        adjusted.grainEnabled = false;
        adjusted.particleDensity *= 0.5;
        adjusted.glowIntensity *= 0.5;
        adjusted.blurIntensity *= 0.5;
        adjusted.threeDIntensity *= 0.5;
      }

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        adjusted.animationSpeed = 0;
        adjusted.parallaxEnabled = false;
        adjusted.scrollEffects = false;
      }

      return adjusted;
    };

    const modeAwareTheme: ManzarTheme = {
      ...baseTheme,
      backgroundColor: colorMode === 'light' ? '#F3EDE2' : '#1B120B',
      textColor: colorMode === 'light' ? '#1B120B' : '#F3EDE2',
      mutedTextColor: colorMode === 'light' ? '#6E3B16' : '#D7C09E',
      cardColor: colorMode === 'light' ? 'rgba(215, 192, 158, 0.55)' : 'rgba(41, 26, 14, 0.92)',
      borderColor: colorMode === 'light' ? 'rgba(78, 41, 17, 0.2)' : 'rgba(215, 192, 158, 0.18)',
      primaryColor: colorMode === 'light' ? '#8F511D' : '#BD9968',
      secondaryColor: colorMode === 'light' ? '#A06932' : '#D7C09E',
      accentColor: colorMode === 'light' ? '#6E3B16' : '#A06932',
    };

    const finalTheme = adjustThemeForPerformance(modeAwareTheme, performanceMode);
    setActiveTheme(finalTheme);
    applyTheme(finalTheme);
  }, [baseTheme, performanceMode, colorMode]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setBaseTheme((prev) => ({ ...prev }));
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme: activeTheme,
        setTheme: setBaseTheme,
        performanceMode,
        setPerformanceMode,
        colorMode,
        setColorMode,
        toggleColorMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export function usePerformanceMode() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('usePerformanceMode must be used within a ThemeProvider');
  }
  return { performanceMode: context.performanceMode, setPerformanceMode: context.setPerformanceMode };
}
