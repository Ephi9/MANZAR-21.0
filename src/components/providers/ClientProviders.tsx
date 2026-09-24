'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { ThemeProvider } from '@/features/theme/components/ThemeProvider';
import { ToastProvider } from '@/components/ui/toast';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';

const CustomCursor = dynamic(() => import('@/components/layout/CustomCursor').then((mod) => mod.CustomCursor), { ssr: false });
const GrainOverlay = dynamic(() => import('@/components/layout/GrainOverlay').then((mod) => mod.GrainOverlay), { ssr: false });
const ScrollProgress = dynamic(() => import('@/components/animations/ScrollProgress'), { ssr: false });
const GlobalCanvas = dynamic(() => import('@/components/three/GlobalCanvas'), { ssr: false });
const FirstVisitPreloader = dynamic(
  () => import('@/components/layout/FirstVisitPreloader').then((mod) => mod.FirstVisitPreloader),
  { ssr: false }
);

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </ToastProvider>

      {/* Global UI Overlays */}
      <FirstVisitPreloader />
      <CustomCursor />
      <ScrollProgress />

      {/* Global 3D Background Canvas */}
      <div className="fixed inset-0 z-[-1] pointer-events-none" aria-hidden="true">
        <GlobalCanvas />
      </div>
    </ThemeProvider>
  );
}
