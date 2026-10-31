import React from 'react';
import HolographicBeams from '@/components/ui/beams-background';
import { DashboardNav } from '@/components/navigation/DashboardNav';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-amber-400 selection:text-black">
      {/* Holographic Beams Animated Light Pillars Background */}
      <HolographicBeams
        density={24}
        speed={0.8}
        aberration={2.2}
        opacity={45}
        className="fixed inset-0 pointer-events-none z-0"
      />

      {/* Atmospheric depth vignette */}
      <div className="fixed inset-0 pointer-events-none z-[1] bg-[radial-gradient(ellipse_at_top,transparent_0%,rgba(0,0,0,0.7)_100%)]" />

      {/* Navigation */}
      <DashboardNav />

      {/* Main Content */}
      <main className="relative z-10 pt-20 sm:pt-24 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}
