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

interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  /** Optional custom base radius. If omitted, dynamically adapts to screen width. */
  radius?: number;
  /** Controls the speed of auto-rotation when not interacting. */
  autoRotateSpeed?: number;
}

const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  ({ items, className, radius: customRadius, autoRotateSpeed = 0.018, ...props }, ref) => {
    const [rotation, setRotation] = useState(0);
    const [isInteracting, setIsInteracting] = useState(false);
    const [dynamicRadius, setDynamicRadius] = useState(customRadius || 550);

    const containerRef = useRef<HTMLDivElement>(null);
    const isDraggingRef = useRef(false);
    const startXRef = useRef(0);
    const lastXRef = useRef(0);
    const velocityRef = useRef(0);
    const inertiaRafRef = useRef<number | null>(null);
    const autoRotateRafRef = useRef<number | null>(null);
    const idleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Responsive radius calculation for phones, tablets & desktop
    useEffect(() => {
      if (customRadius) {
        setDynamicRadius(customRadius);
        return;
      }

      const updateRadius = () => {
        const width = window.innerWidth;
        if (width < 640) {
          // Phone: tight circle so 3 cards curve elegantly within viewport
          setDynamicRadius(Math.max(240, Math.min(width * 0.7, 280)));
        } else if (width < 1024) {
          // Tablet
          setDynamicRadius(420);
        } else {
          // Desktop
          setDynamicRadius(560);
        }
      };

      updateRadius();
      window.addEventListener('resize', updateRadius);
      return () => window.removeEventListener('resize', updateRadius);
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
      startXRef.current = clientX;
      lastXRef.current = clientX;
      velocityRef.current = 0;
    };

    const handlePointerMove = (clientX: number) => {
      if (!isDraggingRef.current) return;
      const deltaX = clientX - lastXRef.current;
      lastXRef.current = clientX;

      // Sensitivity factor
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

      // Smooth step towards target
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

    return (
      <div
        ref={ref}
        role="region"
        aria-label="Interactive 3D Circular Gallery"
        onWheel={handleWheel}
        className={cn(
          "relative w-full h-full flex flex-col items-center justify-center select-none overflow-hidden touch-none",
          className
        )}
        style={{ perspective: '1600px' }}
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
          className="relative w-full h-[75vh] sm:h-[80vh] flex items-center justify-center cursor-grab active:cursor-grabbing"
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

              // Depth scaling: front item scales up, back items fade and shrink
              const isFront = normalizedAngle < 45;
              const isVisible = normalizedAngle < 105;
              const opacity = Math.max(0.18, 1 - (normalizedAngle / 130));
              const scale = Math.max(0.78, 1.06 - (normalizedAngle / 500));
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
                    // Phone size: 230x340, Tablet: 270x390, Desktop: 310x450
                    "w-[230px] h-[340px] sm:w-[270px] sm:h-[390px] md:w-[310px] md:h-[450px]",
                    "-ml-[115px] -mt-[170px] sm:-ml-[135px] sm:-mt-[195px] md:-ml-[155px] md:-mt-[225px]",
                    !isVisible && "pointer-events-none"
                  )}
                  style={{
                    transform: `rotateY(${itemAngle}deg) translateZ(${dynamicRadius}px) scale(${scale})`,
                    left: '50%',
                    top: '50%',
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                >
                  {/* Photo Card with Curved Edges & Glossy Glass Rim */}
                  <div className="relative w-full h-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] border border-white/[0.12] bg-zinc-950 group">
                    <Image
                      src={item.photo.url}
                      alt={item.photo.text}
                      fill
                      sizes="(max-width: 640px) 230px, (max-width: 1024px) 270px, 310px"
                      priority={i < 3}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 select-none pointer-events-none"
                      style={{ objectPosition: item.photo.pos || 'center' }}
                    />

                    {/* Specular curved glass sheen overlay */}
                    <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/15 via-white/[0.03] to-transparent pointer-events-none" />

                    {/* Minimal clean bottom metadata (NO clutter, NO photo-by text) */}
                    <div className="absolute inset-x-0 bottom-0 px-4 sm:px-5 pb-4 sm:pb-5 pt-16 bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none">
                      <h3 className="text-sm sm:text-base md:text-lg font-bold text-white leading-snug tracking-tight font-heading line-clamp-1 drop-shadow-md">
                        {item.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-zinc-300 font-medium tracking-wide mt-0.5 line-clamp-1 drop-shadow">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Active highlight rim */}
                    {isFront && (
                      <div className="absolute inset-0 rounded-[28px] sm:rounded-[32px] ring-1 ring-white/30 pointer-events-none" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimal Bottom Dynamic Navigation Controls */}
        <div className="relative z-20 flex items-center gap-4 mt-2 mb-4 pointer-events-auto">
          <button
            type="button"
            onClick={() => rotateBy(anglePerItem)}
            aria-label="Previous photo"
            className="p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 border border-white/15 backdrop-blur-xl transition-all cursor-pointer shadow-lg shadow-black/40"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-zinc-400 font-medium px-3 py-1 rounded-full bg-zinc-900/60 border border-white/10 backdrop-blur-md">
            Drag or Swipe
          </span>

          <button
            type="button"
            onClick={() => rotateBy(-anglePerItem)}
            aria-label="Next photo"
            className="p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 border border-white/15 backdrop-blur-xl transition-all cursor-pointer shadow-lg shadow-black/40"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    );
  }
);

CircularGallery.displayName = 'CircularGallery';

export { CircularGallery };
