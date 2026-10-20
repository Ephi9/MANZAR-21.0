'use client';

import React, { useState, useEffect, useRef, useCallback, type HTMLAttributes } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface GalleryItem {
  title: string;
  subtitle: string;
  photo: {
    url: string;
    text: string;
    aspectRatio?: number;
    pos?: string;
  };
}

interface Dimensions {
  baseCardHeight: number;
  radius: number;
  pitch: number;
  stepAngle: number;
  perspective: number;
  viewportWidth: number;
  isMobile: boolean;
}

interface HelicalGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  autoAdvanceSpeed?: number;
  className?: string;
}

const computeDimensions = (): Dimensions => {
  if (typeof window === 'undefined') {
    return {
      baseCardHeight: 310,
      radius: 600,
      pitch: 105,
      stepAngle: 28,
      perspective: 2000,
      viewportWidth: 1200,
      isMobile: false,
    };
  }

  const w = window.innerWidth;
  const h = window.innerHeight;
  const availH = Math.max(320, h - 160);

  if (w < 640) {
    // Mobile phones: compact radius and pitch for comfortable touch scrolling
    const baseCardHeight = Math.round(Math.min(availH * 0.46, 240));
    const radius = Math.round(Math.max(260, Math.min(w * 0.72, 310)));
    return {
      baseCardHeight,
      radius,
      pitch: 75,
      stepAngle: 32,
      perspective: 1400,
      viewportWidth: w,
      isMobile: true,
    };
  } else if (w < 1024) {
    // Tablets
    const baseCardHeight = Math.round(Math.min(availH * 0.50, 280));
    const radius = Math.round(Math.min(w * 0.52, 460));
    return {
      baseCardHeight,
      radius,
      pitch: 90,
      stepAngle: 30,
      perspective: 1700,
      viewportWidth: w,
      isMobile: false,
    };
  } else {
    // Desktop: grand sweeping 3D helix
    const baseCardHeight = Math.round(Math.min(availH * 0.52, 310));
    const radius = Math.round(Math.max(540, Math.min(w * 0.44, 640)));
    return {
      baseCardHeight,
      radius,
      pitch: 105,
      stepAngle: 28,
      perspective: 2000,
      viewportWidth: w,
      isMobile: false,
    };
  }
};

export const HelicalGallery = React.forwardRef<HTMLDivElement, HelicalGalleryProps>(
  ({ items, className, autoAdvanceSpeed = 0.0008, ...props }, ref) => {
    // Continuous scroll progress index along the helix (0 to items.length - 1)
    const [progress, setProgress] = useState(0);
    const [dimensions, setDimensions] = useState<Dimensions>(() => computeDimensions());
    const [isInteracting, setIsInteracting] = useState(false);

    // Refs for physics and animation loops
    const progressRef = useRef(0);
    const targetProgressRef = useRef(0);
    const isDraggingRef = useRef(false);
    const dragStartYRef = useRef(0);
    const dragStartXRef = useRef(0);
    const lastYRef = useRef(0);
    const lastXRef = useRef(0);
    const velocityRef = useRef(0);
    const animFrameRef = useRef<number | null>(null);
    const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const maxProgress = Math.max(0, items.length - 1);

    // Listen to window resizing
    useEffect(() => {
      const handleResize = () => {
        setDimensions(computeDimensions());
      };

      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);

    const markInteraction = useCallback(() => {
      setIsInteracting(true);
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
      idleTimerRef.current = setTimeout(() => {
        setIsInteracting(false);
      }, 3000);
    }, []);

    // Physics Animation Loop: Smooth lerp towards targetProgress + auto-drift when idle
    useEffect(() => {
      let lastTimestamp = performance.now();

      const loop = (timestamp: number) => {
        const deltaMs = Math.min(50, timestamp - lastTimestamp);
        lastTimestamp = timestamp;

        if (!isDraggingRef.current) {
          // If idle and not dragging, apply gentle auto-drift
          if (!isInteracting && autoAdvanceSpeed > 0) {
            targetProgressRef.current = (targetProgressRef.current + autoAdvanceSpeed * (deltaMs / 16)) % (maxProgress + 1);
            if (targetProgressRef.current < 0) targetProgressRef.current += maxProgress + 1;
          }

          // Apply momentum velocity decay
          if (Math.abs(velocityRef.current) > 0.0001) {
            targetProgressRef.current += velocityRef.current;
            velocityRef.current *= 0.92; // Friction decay
          }

          // Elastic boundary clamp: gently pull back if overshooting limits
          if (targetProgressRef.current < 0) {
            targetProgressRef.current += (0 - targetProgressRef.current) * 0.15;
          } else if (targetProgressRef.current > maxProgress) {
            targetProgressRef.current += (maxProgress - targetProgressRef.current) * 0.15;
          }
        }

        // Smooth spring interpolation (lerp)
        const lerpFactor = 0.14;
        const diff = targetProgressRef.current - progressRef.current;
        if (Math.abs(diff) > 0.0001) {
          progressRef.current += diff * lerpFactor;
          setProgress(progressRef.current);
        }

        animFrameRef.current = requestAnimationFrame(loop);
      };

      animFrameRef.current = requestAnimationFrame(loop);

      return () => {
        if (animFrameRef.current) {
          cancelAnimationFrame(animFrameRef.current);
        }
        if (idleTimerRef.current) {
          clearTimeout(idleTimerRef.current);
        }
      };
    }, [isInteracting, autoAdvanceSpeed, maxProgress]);

    // Pointer Drag & Swipe Handling
    const handlePointerDown = (clientX: number, clientY: number) => {
      isDraggingRef.current = true;
      markInteraction();
      velocityRef.current = 0;

      dragStartXRef.current = clientX;
      dragStartYRef.current = clientY;
      lastXRef.current = clientX;
      lastYRef.current = clientY;
    };

    const handlePointerMove = (clientX: number, clientY: number) => {
      if (!isDraggingRef.current) return;
      markInteraction();

      const deltaY = clientY - lastYRef.current;
      const deltaX = clientX - lastXRef.current;
      lastXRef.current = clientX;
      lastYRef.current = clientY;

      // Vertical drag shifts progress directly; horizontal drag also rotates helix
      const sensitivity = dimensions.isMobile ? 0.0045 : 0.0035;
      const combinedDelta = -(deltaY + deltaX * 0.75) * sensitivity;

      targetProgressRef.current += combinedDelta;
      velocityRef.current = combinedDelta * 0.7;

      // Elastic resistance when dragging past ends
      if (targetProgressRef.current < 0) {
        targetProgressRef.current *= 0.85;
      } else if (targetProgressRef.current > maxProgress) {
        const overshoot = targetProgressRef.current - maxProgress;
        targetProgressRef.current = maxProgress + overshoot * 0.85;
      }
    };

    const handlePointerUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      markInteraction();
    };

    // Wheel Interaction (Mouse Wheel & Trackpad Two-Finger Scroll)
    const handleWheel = (e: React.WheelEvent) => {
      markInteraction();

      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 1) return;

      const wheelSensitivity = 0.0022;
      const step = delta * wheelSensitivity;

      targetProgressRef.current = Math.max(-0.5, Math.min(maxProgress + 0.5, targetProgressRef.current + step));
    };

    // Step to Next/Previous Card via Chevron Buttons
    const stepBy = useCallback(
      (amount: number) => {
        markInteraction();
        velocityRef.current = 0;

        const currentRounded = Math.round(targetProgressRef.current);
        const nextIndex = Math.max(0, Math.min(maxProgress, currentRounded + amount));
        targetProgressRef.current = nextIndex;
      },
      [markInteraction, maxProgress]
    );

    // Click on Card directly focuses it in the center
    const handleCardClick = (index: number) => {
      markInteraction();
      velocityRef.current = 0;
      targetProgressRef.current = index;
    };

    // Keyboard Arrow Navigation
    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          stepBy(1);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          stepBy(-1);
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, [stepBy]);

    const activeIndex = Math.max(0, Math.min(items.length - 1, Math.round(progress)));

    return (
      <div
        ref={ref}
        role="region"
        aria-label="Interactive 3D Helical Photo Gallery"
        onWheel={handleWheel}
        className={cn(
          'relative w-full h-full flex flex-col items-center justify-between select-none overflow-hidden touch-none',
          className
        )}
        style={{ perspective: `${dimensions.perspective}px` }}
        {...props}
      >
        {/* Ambient Top & Bottom Vignettes for Helical Depth */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black via-black/70 to-transparent pointer-events-none z-20" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-20" />

        {/* 3D Helical Rotator Stage */}
        <div
          role="slider"
          aria-label="3D Helical Photo Gallery (Interactive rotation)"
          aria-valuemin={0}
          aria-valuemax={Math.max(0, items.length - 1)}
          aria-valuenow={Math.round(progress)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
              e.preventDefault();
              stepBy(1);
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
              e.preventDefault();
              stepBy(-1);
            }
          }}
          onMouseDown={(e) => handlePointerDown(e.clientX, e.clientY)}
          onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={(e) => {
            if (e.touches.length === 1) {
              handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
            }
          }}
          onTouchMove={(e) => {
            if (e.touches.length === 1) {
              handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
            }
          }}
          onTouchEnd={handlePointerUp}
          className="relative w-full flex-1 flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible focus:outline-none focus:ring-1 focus:ring-amber-400/40"
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Helical Spiral Container */}
          <div
            className="relative w-full h-full flex items-center justify-center pointer-events-none"
            style={{
              transformStyle: 'preserve-3d',
              // Dynamic world rotation and vertical progression of the helix
              transform: `rotateX(-3deg) translateY(${-progress * dimensions.pitch}px) rotateY(${-progress * dimensions.stepAngle}deg)`,
            }}
          >
            {items.map((item, i) => {
              // Static helical coordinates for card i
              const itemAngle = i * dimensions.stepAngle;
              const itemY = i * dimensions.pitch;

              // Relative index distance from focal center
              const distFromFocal = i - progress;
              const absDist = Math.abs(distFromFocal);

              // Visibility cone: only render cards within visible spiral range to ensure high FPS
              const isVisible = absDist < 5.2;
              const isCenter = absDist < 0.45;

              // Smooth depth of field fading and scaling
              const opacity = Math.max(0, Math.min(1, 1 - (absDist - 0.2) / 4.4));
              const scale = Math.max(0.74, 1.05 - absDist * 0.065);
              const zIndex = Math.round(500 - absDist * 40);

              // Aspect ratio and adaptive sizing
              const rawRatio = item.photo.aspectRatio || 1.33;
              const aspectRatio = Math.max(0.74, Math.min(rawRatio, 1.65));

              let cardH = dimensions.baseCardHeight;
              if (aspectRatio > 1.4) {
                cardH = Math.round(dimensions.baseCardHeight * 0.92);
              } else if (aspectRatio < 0.9) {
                cardH = Math.round(dimensions.baseCardHeight * 1.05);
              }

              let cardW = Math.round(cardH * aspectRatio);
              const maxW = Math.round(dimensions.viewportWidth * (dimensions.isMobile ? 0.82 : 0.44));
              if (cardW > maxW) {
                cardW = maxW;
                cardH = Math.round(cardW / aspectRatio);
              }

              const halfW = Math.round(cardW / 2);
              const halfH = Math.round(cardH / 2);

              if (!isVisible) {
                return null;
              }

              return (
                <div
                  key={item.photo.url}
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.title} - ${item.subtitle}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(i);
                  }}
                  className={cn(
                    'absolute pointer-events-auto transition-opacity duration-200 cursor-pointer',
                    !isVisible && 'pointer-events-none'
                  )}
                  style={{
                    width: `${cardW}px`,
                    height: `${cardH}px`,
                    marginLeft: `-${halfW}px`,
                    marginTop: `-${halfH}px`,
                    // Helical positioning: Azimuthal rotation, radial extension, and vertical rise
                    transform: `translateY(${itemY}px) rotateY(${itemAngle}deg) translateZ(${dimensions.radius}px) scale(${scale})`,
                    left: '50%',
                    top: '50%',
                    opacity,
                    zIndex,
                    backfaceVisibility: 'hidden',
                  }}
                >
                  {/* Photo Card Frame with curved edges, smooth border & subtle glass sheen */}
                  <div className="relative w-full h-full rounded-[22px] sm:rounded-[26px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] border border-white/[0.14] hover:border-white/30 bg-zinc-950 transition-colors group">
                    {/* Dual-layer rendering: blurred ambient backdrop + sharp centered image */}
                    <Image
                      src={item.photo.url}
                      alt=""
                      fill
                      sizes="100px"
                      aria-hidden="true"
                      className="object-cover blur-2xl opacity-30 scale-125 select-none pointer-events-none"
                    />

                    <Image
                      src={item.photo.url}
                      alt={item.photo.text}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 650px"
                      quality={95}
                      priority={i < 4}
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 select-none pointer-events-none"
                      style={{ objectPosition: item.photo.pos || 'center' }}
                    />

                    {/* Specular curved glass sheen overlay */}
                    <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/14 via-white/[0.03] to-transparent pointer-events-none" />

                    {/* Minimal clean bottom metadata */}
                    <div className="absolute inset-x-0 bottom-0 px-4 pb-3.5 pt-14 bg-gradient-to-t from-black/95 via-black/50 to-transparent pointer-events-none">
                      <h3 className="text-xs sm:text-sm font-bold text-white leading-snug tracking-tight font-heading truncate drop-shadow-md">
                        {item.title}
                      </h3>
                      <p className="text-[10px] sm:text-[11px] text-zinc-300 font-medium tracking-wide mt-0.5 truncate drop-shadow">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Active center spotlight rim */}
                    {isCenter && (
                      <div className="absolute inset-0 rounded-[22px] sm:rounded-[26px] ring-1 ring-amber-400/40 pointer-events-none" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimal Bottom Dynamic Navigation Controls (Caption Removed as Requested) */}
        <div className="relative z-30 flex items-center gap-3 sm:gap-4 mb-3 sm:mb-5 pointer-events-auto shrink-0">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous photo in helical gallery"
            className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 border border-white/15 backdrop-blur-xl transition-all cursor-pointer shadow-lg shadow-black/40"
          >
            <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>

          {/* Minimalist Index Indicator Counter (No drag or swipe caption) */}
          <div className="text-[11px] sm:text-xs font-mono tracking-widest text-zinc-300 font-semibold px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-white/15 backdrop-blur-md shadow-md">
            <span className="text-white font-bold">{String(activeIndex + 1).padStart(2, '0')}</span>
            <span className="text-zinc-500 mx-1.5">/</span>
            <span className="text-zinc-400">{String(items.length).padStart(2, '0')}</span>
          </div>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next photo in helical gallery"
            className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 border border-white/15 backdrop-blur-xl transition-all cursor-pointer shadow-lg shadow-black/40"
          >
            <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>
        </div>
      </div>
    );
  }
);

HelicalGallery.displayName = 'HelicalGallery';

export default HelicalGallery;
