'use client'

import React, { useEffect, useState } from 'react';

interface WebGLFallbackProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

function useWebGLSupport() {
  const [isSupported, setIsSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setIsSupported(gl instanceof WebGLRenderingContext);
    } catch (e) {
      setIsSupported(false);
    }
  }, []);

  return isSupported;
}

function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersReducedMotion;
}

export default function WebGLFallback({ children, fallback }: WebGLFallbackProps) {
  const isSupported = useWebGLSupport();
  const prefersReducedMotion = useReducedMotion();

  if (isSupported === null) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-zinc-950 text-white">
        <div className="animate-pulse">Checking system capabilities...</div>
      </div>
    );
  }

  if (!isSupported || prefersReducedMotion) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
