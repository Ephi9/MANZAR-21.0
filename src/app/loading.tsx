import React from 'react';

/**
 * Route-level loading indicator across the website.
 *
 * Provides a fluid, non-blocking top progress shimmer during Next.js route transitions
 * and streaming page segments. Zero backdrop blur, zero DOM overlay, zero layout shifts.
 */
export default function Loading() {
  return (
    <div
      className="fixed top-0 left-0 right-0 z-[99999] pointer-events-none h-[2.5px] overflow-hidden bg-transparent"
      aria-hidden="true"
    >
      <div className="h-full w-2/5 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 shadow-[0_0_12px_rgba(245,158,11,0.8)] rounded-full animate-route-progress" />
    </div>
  );
}
