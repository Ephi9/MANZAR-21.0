'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ManzarTheme } from '../types';
import { DEFAULT_THEME } from '../presets';
import { applyTheme } from '../engine';

export type PerformanceMode = 'cinematic' | 'balanced' | 'performance';

interface ThemeContextType {
  theme: ManzarTheme;
  setTheme: (theme: ManzarTheme) => void;
  performanceMode: PerformanceMode;
  setPerformanceMode: (mode: PerformanceMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  initialTheme?: ManzarTheme;
}

export function ThemeProvider({ children, initialTheme = DEFAULT_THEME }: ThemeProviderProps) {
  const [baseTheme, setBaseTheme] = useState<ManzarTheme>(initialTheme);
  const [performanceMode, setPerformanceMode] = useState<PerformanceMode>('cinematic');
  const [activeTheme, setActiveTheme] = useState<ManzarTheme>(baseTheme);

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

    const finalTheme = adjustThemeForPerformance(baseTheme, performanceMode);
    setActiveTheme(finalTheme);
    applyTheme(finalTheme);
  }, [baseTheme, performanceMode]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setBaseTheme((prev) => ({ ...prev }));
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: activeTheme, setTheme: setBaseTheme, performanceMode, setPerformanceMode }}>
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
