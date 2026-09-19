'use client'

import React, { useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { View, Preload } from '@react-three/drei';

interface GlobalCanvasProps {
  children?: React.ReactNode;
}

export default function GlobalCanvas({ children }: GlobalCanvasProps) {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-10"
      aria-hidden="true"
    >
      <Canvas
        eventSource={containerRef}
        className="pointer-events-none"
        dpr={[1, 1.5]}
        gl={{ 
          powerPreference: 'high-performance', 
          antialias: true, 
          alpha: true 
        }}
      >
        <View.Port />
        <Preload all />
      </Canvas>
      {children && (
        <div className="pointer-events-auto w-full h-full">
          {children}
        </div>
      )}
    </div>
  );
}
