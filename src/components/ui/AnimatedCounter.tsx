'use client';

import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

export function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const start = 0;
      const end = value;
      if (start === end) return;

      const duration = 1800;
      let startTime: number | null = null;
      let rafId = 0;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentVal = Math.floor(easeOutQuart * end);
        
        if (ref.current) {
          ref.current.textContent = currentVal.toLocaleString();
        }
        
        if (progress < 1) {
          rafId = requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      rafId = requestAnimationFrame(animate);

      return () => {
        if (rafId) cancelAnimationFrame(rafId);
      };
    }
  }, [value, isInView]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}
