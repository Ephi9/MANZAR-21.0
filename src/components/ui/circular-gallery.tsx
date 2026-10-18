"use client";

import React, { useState, useEffect, useRef, useCallback, type HTMLAttributes } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** A single gallery item with display metadata and photo details. */
export interface GalleryItem {
  title: string;
  subtitle: string;
  photo: {
    url: string;
    text: string;
    pos?: string;
  };
}

interface Dimensions {
  cardWidth: number;
  cardHeight: number;
  radius: number;
  perspective: number;
}

interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  /** Optional custom base radius. If omitted, dynamically adapts to screen size. */
  radius?: number;
  /** Controls the speed of auto-rotation when not interacting. */
  autoRotateSpeed?: number;
}

const computeDimensions = (customRadius?: number): Dimensions => {
  if (typeof window === 'undefined') {
    return { cardWidth: 220, cardHeight: 320, radius: customRadius || 520, perspective: 2100 };
  }

  const w = window.innerWidth;
  const h = window.innerHeight;
  // Available height taking into account top navbar and bottom navigation
  const availH = Math.max(340, h - 170);

  if (w < 640) {
    // Mobile phones: compact card that never touches navbar, with tight curved radius
    const cardHeight = Math.round(Math.min(availH * 0.52, 280));
    const cardWidth = Math.round(cardHeight * 0.68);
    const radius = customRadius || Math.round(Math.max(210, Math.min(w * 0.60, 250)));
    return { cardWidth, cardHeight, radius, perspective: 1500 };
  } else if (w < 1024) {
    // Tablets
    const cardHeight = Math.round(Math.min(availH * 0.54, 320));
    const cardWidth = Math.round(cardHeight * 0.68);
    const radius = customRadius || Math.round(Math.min(w * 0.44, 420));
    return { cardWidth, cardHeight, radius, perspective: 1800 };
  } else {
    // Desktop: generous clearance above (navbar) and below (controls), wide arc to prevent card overlap
    const cardHeight = Math.round(Math.min(availH * 0.55, 340));
    const cardWidth = Math.round(cardHeight * 0.68);
    const radius = customRadius || Math.round(Math.max(480, Math.min(w * 0.40, 560)));
    return { cardWidth, cardHeight, radius, perspective: 2100 };
  }
};

const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  ({ items, className, radius: customRadius, autoRotateSpeed = 0.016, ...props }, ref) => {
    const [rotation, setRotation] = useState(0);
    const [isInteracting, setIsInteracting] = useState(false);
    const [dimensions, setDimensions] = useState<Dimensions>(() => computeDimensions(customRadius));

    const containerRef = useRef<HTMLDivElement>(null);
    const isDraggingRef = useRef(false);
    const lastXRef = useRef(0);
    const velocityRef = useRef(0);
    const inertiaRafRef = useRef<number | null>(null);
    const autoRotateRafRef = useRef<number | null>(null);
    const idleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Dynamic resizing listener on window resize
    useEffect(() => {
      const handleResize = () => {
        setDimensions(computeDimensions(customRadius));
      };

      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, [customRadius]);

    const markInteraction = useCallback(() => {
      setIsInteracting(true);
      if (idleTimeoutRef.current) {
        clearTimeout(idleTimeoutRef.current);
      }
      idleTimeoutRef.current = setTimeout(() => {
        setIsInteracting(false);
      }, 2500);
    }, []);

    // Continuous auto-rotation when user is idle
    useEffect(() => {
      const autoRotate = () => {
        if (!isInteracting && !isDraggingRef.current) {
          setRotation((prev) => (prev + autoRotateSpeed) % 360);
        }
        autoRotateRafRef.current = requestAnimationFrame(autoRotate);
      };

      autoRotateRafRef.current = requestAnimationFrame(autoRotate);

      return () => {
        if (autoRotateRafRef.current) {
          cancelAnimationFrame(autoRotateRafRef.current);
        }
        if (idleTimeoutRef.current) {
          clearTimeout(idleTimeoutRef.current);
        }
      };
    }, [isInteracting, autoRotateSpeed]);

    // Inertia decay loop when releasing drag/swipe
    const applyInertia = useCallback(() => {
      if (Math.abs(velocityRef.current) > 0.02) {
        setRotation((prev) => (prev + velocityRef.current) % 360);
        velocityRef.current *= 0.94; // Smooth friction decay
        inertiaRafRef.current = requestAnimationFrame(applyInertia);
      } else {
        velocityRef.current = 0;
        markInteraction();
      }
    }, [markInteraction]);

    // Drag / Touch handlers
    const handlePointerDown = (clientX: number) => {
      if (inertiaRafRef.current) {
        cancelAnimationFrame(inertiaRafRef.current);
      }
      isDraggingRef.current = true;
      setIsInteracting(true);
      lastXRef.current = clientX;
      velocityRef.current = 0;
    };

    const handlePointerMove = (clientX: number) => {
      if (!isDraggingRef.current) return;
      const deltaX = clientX - lastXRef.current;
      lastXRef.current = clientX;

      const sensitivity = 0.28;
      const rotationDelta = deltaX * sensitivity;
      velocityRef.current = rotationDelta;

      setRotation((prev) => (prev + rotationDelta) % 360);
    };

    const handlePointerUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      inertiaRafRef.current = requestAnimationFrame(applyInertia);
    };

    // Mouse handlers
    const onMouseDown = (e: React.MouseEvent) => {
      handlePointerDown(e.clientX);
    };

    const onMouseMove = (e: React.MouseEvent) => {
      handlePointerMove(e.clientX);
    };

    const onMouseUp = () => {
      handlePointerUp();
    };

    // Touch handlers for mobile
    const onTouchStart = (e: React.TouchEvent) => {
      if (e.touches.length === 1) {
        handlePointerDown(e.touches[0].clientX);
      }
    };

    const onTouchMove = (e: React.TouchEvent) => {
      if (e.touches.length === 1 && isDraggingRef.current) {
        handlePointerMove(e.touches[0].clientX);
      }
    };

    const onTouchEnd = () => {
      handlePointerUp();
    };

    // Mouse wheel support inside the gallery
    const handleWheel = (e: React.WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 2) return;

      markInteraction();
      if (inertiaRafRef.current) cancelAnimationFrame(inertiaRafRef.current);

      const step = (delta > 0 ? -1 : 1) * 3;
      setRotation((prev) => (prev + step) % 360);
    };

    // Step to Next/Previous card
    const anglePerItem = 360 / items.length;

    const rotateBy = (degrees: number) => {
      markInteraction();
      if (inertiaRafRef.current) cancelAnimationFrame(inertiaRafRef.current);
      setRotation((prev) => prev + degrees);
    };

    const rotateToIndex = (targetIndex: number) => {
      markInteraction();
      if (inertiaRafRef.current) cancelAnimationFrame(inertiaRafRef.current);

      const targetAngle = -targetIndex * anglePerItem;
      const currentNormalized = ((rotation % 360) + 360) % 360;
      let diff = ((targetAngle - currentNormalized + 180) % 360) - 180;
      if (diff < -180) diff += 360;

      setRotation((prev) => prev + diff);
    };

    const halfWidth = dimensions.cardWidth / 2;
    const halfHeight = dimensions.cardHeight / 2;

    return (
      <div
        ref={ref}
        role="region"
        aria-label="Interactive 3D Circular Gallery"
        onWheel={handleWheel}
        className={cn(
          "relative w-full h-full flex flex-col items-center justify-between select-none overflow-hidden touch-none",
          className
        )}
        style={{ perspective: `${dimensions.perspective}px` }}
        {...props}
      >
        {/* Interactive 3D Rotator Stage */}
        <div
          ref={containerRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="relative w-full flex-1 flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible"
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="relative w-full h-full flex items-center justify-center pointer-events-none"
            style={{
              transform: `rotateY(${rotation}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {items.map((item, i) => {
              const itemAngle = i * anglePerItem;
              const totalRotation = ((rotation % 360) + 360) % 360;
              const relativeAngle = ((itemAngle + totalRotation) % 360);
              const normalizedAngle = Math.abs(relativeAngle > 180 ? 360 - relativeAngle : relativeAngle);

              // Depth scaling: front item is hero, side items scale down smoothly
              const isFront = normalizedAngle < 40;
              const isVisible = normalizedAngle < 105;
              const opacity = Math.max(0.18, 1 - (normalizedAngle / 130));
              const scale = Math.max(0.76, 1.04 - (normalizedAngle / 550));
              const zIndex = Math.round(100 - normalizedAngle);

              return (
                <div
                  key={item.photo.url}
                  role="group"
                  aria-label={item.title}
                  onClick={(e) => {
                    e.stopPropagation();
                    rotateToIndex(i);
                  }}
                  className={cn(
                    "absolute pointer-events-auto transition-opacity duration-300",
                    !isVisible && "pointer-events-none"
                  )}
                  style={{
                    width: `${dimensions.cardWidth}px`,
                    height: `${dimensions.cardHeight}px`,
                    marginLeft: `-${halfWidth}px`,
                    marginTop: `-${halfHeight}px`,
                    transform: `rotateY(${itemAngle}deg) translateZ(${dimensions.radius}px) scale(${scale})`,
                    left: '50%',
                    top: '50%',
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                >
                  {/* Photo Card with Curved Edges & Subtle Glass Highlight */}
                  <div className="relative w-full h-full rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.8)] border border-white/[0.12] bg-zinc-950 group">
                    <Image
                      src={item.photo.url}
                      alt={item.photo.text}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                      quality={92}
                      priority={i < 4}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 select-none pointer-events-none"
                      style={{ objectPosition: item.photo.pos || 'center' }}
                    />

                    {/* Specular curved glass sheen overlay */}
                    <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/12 via-white/[0.02] to-transparent pointer-events-none" />

                    {/* Minimal clean bottom metadata */}
                    <div className="absolute inset-x-0 bottom-0 px-3.5 sm:px-4 pb-3.5 sm:pb-4 pt-14 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none">
                      <h3 className="text-xs sm:text-sm font-bold text-white leading-snug tracking-tight font-heading truncate drop-shadow-md">
                        {item.title}
                      </h3>
                      <p className="text-[10px] sm:text-[11px] text-zinc-300 font-medium tracking-wide mt-0.5 truncate drop-shadow">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Active highlight rim */}
                    {isFront && (
                      <div className="absolute inset-0 rounded-[24px] sm:rounded-[28px] ring-1 ring-white/30 pointer-events-none" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimal Bottom Dynamic Navigation Controls */}
        <div className="relative z-30 flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 pointer-events-auto shrink-0">
          <button
            type="button"
            onClick={() => rotateBy(anglePerItem)}
            aria-label="Previous photo"
            className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 border border-white/15 backdrop-blur-xl transition-all cursor-pointer shadow-lg shadow-black/40"
          >
            <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>

          <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-zinc-400 font-medium px-3 py-1 rounded-full bg-zinc-900/60 border border-white/10 backdrop-blur-md">
            Drag or Swipe
          </span>

          <button
            type="button"
            onClick={() => rotateBy(-anglePerItem)}
            aria-label="Next photo"
            className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 border border-white/15 backdrop-blur-xl transition-all cursor-pointer shadow-lg shadow-black/40"
          >
            <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>
        </div>
      </div>
    );
  }
);

CircularGallery.displayName = 'CircularGallery';

export { CircularGallery };
