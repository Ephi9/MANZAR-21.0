'use client';

import React from 'react';
import { AuthUI } from '@/components/ui/auth-ui';

export function CTASection() {
  return (
    <section id="pre-register" className="py-16 md:py-24 px-4 sm:px-6 lg:px-12 bg-black relative overflow-hidden">
      {/* Background radial ambiance */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/15 blur-[150px] rounded-full pointer-events-none" />

      {/* Embedded Registration UI Card */}
      <div className="max-w-7xl mx-auto relative z-10">
        <AuthUI embedded={true} />
      </div>
    </section>
  );
}

export default CTASection;
