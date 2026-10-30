'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { ThemeProvider } from '@/features/theme/components/ThemeProvider';
import { ToastProvider } from '@/components/ui/toast';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';

const CustomCursor = dynamic(() => import('@/components/layout/CustomCursor').then((mod) => mod.CustomCursor), { ssr: false });
const ScrollProgress = dynamic(() => import('@/components/animations/ScrollProgress'), { ssr: false });
const GlobalCanvas = dynamic(() => import('@/components/three/GlobalCanvas'), { ssr: false });
const InitialPageLoader = dynamic(() => import('@/components/animations/InitialPageLoader').then((mod) => mod.InitialPageLoader), { ssr: false });

export function ClientProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Defensive safeguard: ensure body and html overflow are unlocked
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

    // Clear any legacy preloader storage keys from previous sessions
    try {
      sessionStorage.removeItem('manzar_seen_intro_v21');
      localStorage.removeItem('manzar_seen_intro_v21');
    } catch {}
  }, []);

  return (
    <ThemeProvider>
      <ToastProvider>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </ToastProvider>

      {/* Global Initial Load Animation */}
      <InitialPageLoader />

      {/* Global UI Overlays */}
      <CustomCursor />
      <ScrollProgress />

      {/* Global 3D Background Canvas */}
      <div className="fixed inset-0 z-[-1] pointer-events-none" aria-hidden="true">
        <GlobalCanvas />
      </div>
    </ThemeProvider>
  );
}
