'use client'

import React, { useState } from 'react';
import { PerformanceMonitor, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';

export default function PerformanceAdapter() {
  const [degraded, setDegraded] = useState(false);

  return (
    <>
      <PerformanceMonitor
        onDecline={() => {
          if (!degraded) {
            setDegraded(true);
            if (process.env.NODE_ENV === 'development') {
              console.log('Performance mode: DEGRADED (FPS dropped)');
            }
          }
        }}
        onIncline={() => {
          if (degraded) {
            setDegraded(false);
            if (process.env.NODE_ENV === 'development') {
              console.log('Performance mode: RESTORED (FPS improved)');
            }
          }
        }}
      />
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
    </>
  );
}
