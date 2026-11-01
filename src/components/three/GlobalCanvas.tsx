'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { View, Preload } from '@react-three/drei';

interface GlobalCanvasProps {
  children?: React.ReactNode;
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any) {
    console.warn('GlobalCanvas WebGL Error:', error);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export default function GlobalCanvas({ children }: GlobalCanvasProps) {
  const [mounted, setMounted] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    // Only initialize WebGL when there are active children requiring 3D views
    if (!children) return;
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setHasWebGL(Boolean(gl));
    } catch {
      setHasWebGL(false);
    }
    setMounted(true);
  }, [children]);

  // If no children need the canvas, return null to eliminate GPU/CPU overhead completely
  if (!children) {
    return null;
  }

  if (!mounted || !hasWebGL) {
    return (
      <div className="fixed inset-0 pointer-events-none z-10" aria-hidden="true">
        <div className="pointer-events-auto w-full h-full">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-10"
      aria-hidden="true"
    >
      <CanvasErrorBoundary>
        <Canvas
          eventSource={containerRef}
          className="pointer-events-none"
          dpr={[1, 1.5]}
          gl={{ 
            powerPreference: 'default', 
            antialias: true, 
            alpha: true 
          }}
        >
          <View.Port />
          <Preload all />
        </Canvas>
      </CanvasErrorBoundary>
      <div className="pointer-events-auto w-full h-full">
        {children}
      </div>
    </div>
  );
}
