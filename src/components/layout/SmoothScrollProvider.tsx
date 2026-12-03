'use client';

import * as React from 'react';
import { ReactLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';
import { useReducedMotion } from 'framer-motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = React.useRef<any>(null);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [isTouchOnly, setIsTouchOnly] = React.useState(false);

  React.useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    setIsTouchOnly(coarse && !fine);
  }, []);

  const disableLenis = Boolean(prefersReducedMotion || isTouchOnly || pathname.startsWith('/admin') || pathname.startsWith('/volunteer'));

  React.useEffect(() => {
    if (disableLenis) return;

    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(500, 33);

    return () => {
      gsap.ticker.remove(update);
    };
  }, [disableLenis]);

  React.useEffect(() => {
    if (disableLenis) {
      if (typeof window !== 'undefined' && !window.location.hash) {
        window.scrollTo(0, 0);
      }
      return;
    }

    const lenis = lenisRef.current?.lenis;
    if (lenis) {
      if (typeof window !== 'undefined') {
        (window as any).__lenis = lenis;
      }
      if (typeof window !== 'undefined' && window.location.hash) {
        const targetEl = document.querySelector(window.location.hash);
        if (targetEl) {
          lenis.scrollTo(targetEl, { immediate: true });
          requestAnimationFrame(() => ScrollTrigger.refresh());
          return;
        }
      }
      lenis.scrollTo(0, { immediate: true });
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }
  }, [pathname, disableLenis]);

  if (disableLenis) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      ref={lenisRef}
      autoRaf={false}
      root
      options={{
        duration: 0.85,
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 1.0,
        syncTouch: false,
        touchMultiplier: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      }}
      onScroll={ScrollTrigger.update}
    >
      {children}
    </ReactLenis>
  );
}
