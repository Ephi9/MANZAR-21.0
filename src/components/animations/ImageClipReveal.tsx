'use client'

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

interface ImageClipRevealProps {
  src: string;
  alt: string;
  className?: string;
  grayscale?: boolean;
}

export default function ImageClipReveal({ src, alt, className = '', grayscale = true }: ImageClipRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    if (!containerRef.current || !imageRef.current) return;

    gsap.set(containerRef.current, { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' });
    gsap.set(imageRef.current, { scale: 1.3 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
      }
    });

    tl.to(containerRef.current, {
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      duration: 1.5,
      ease: 'power4.inOut'
    }, 0);

    tl.to(imageRef.current, {
      scale: 1,
      duration: 1.5,
      ease: 'power4.inOut'
    }, 0);

    if (grayscale) {
      tl.to(imageRef.current, {
        filter: 'grayscale(0%)',
        duration: 1,
        ease: 'power2.inOut'
      }, 0.5);
    }
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <Image
        ref={imageRef as any}
        src={src}
        alt={alt}
        fill
        className={`object-cover ${grayscale ? 'grayscale' : ''}`}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );
}
