'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { ThemeProvider } from '@/features/theme/components/ThemeProvider';
import { ToastProvider } from '@/components/ui/toast';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';

const CustomCursor = dynamic(() => import('@/components/layout/CustomCursor').then((mod) => mod.CustomCursor), { ssr: false });
const ScrollProgress = dynamic(() => import('@/components/animations/ScrollProgress'), { ssr: false });

export function ClientProviders({ children }: { children: React.ReactNode }) {
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    // Defensive safeguard: ensure body and html overflow are unlocked
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

    // Clear any legacy preloader storage keys from previous sessions
    try {
      sessionStorage.removeItem('manzar_seen_intro_v21');
      localStorage.removeItem('manzar_seen_intro_v21');
    } catch {}

    // Avoid loading custom cursor RAF chunk on touch-only mobile devices
    const mq = window.matchMedia('(pointer: fine)');
    const syncPointer = () => setHasFinePointer(mq.matches);
    syncPointer();
    mq.addEventListener('change', syncPointer);
    return () => mq.removeEventListener('change', syncPointer);
  }, []);

  return (
    <ThemeProvider>
      <ToastProvider>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </ToastProvider>

      {/* Global UI Overlays */}
      {hasFinePointer && <CustomCursor />}
      <ScrollProgress />
    </ThemeProvider>
  );
}
