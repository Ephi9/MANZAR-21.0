'use client'

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface MaskedTextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
}

export function MaskedTextReveal({ 
  text, 
  as: Component = 'p', 
  className = '', 
  delay = 0 
}: MaskedTextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const split = new SplitType(containerRef.current, { types: 'words,chars' });
    
    gsap.set(split.chars, { yPercent: 120 });
    gsap.set(split.words, { overflow: 'hidden' });

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 85%',
      animation: gsap.to(split.chars, {
        yPercent: 0,
        duration: 1,
        stagger: 0.02,
        ease: 'power4.out',
        delay: delay
      }),
    });

    return () => {
      split.revert();
    };
  }, { scope: containerRef });

  return (
    <Component 
      ref={containerRef as any} 
      className={className}
      aria-label={text}
    >
      <span aria-hidden="true">{text}</span>
    </Component>
  );
}

export default MaskedTextReveal;
