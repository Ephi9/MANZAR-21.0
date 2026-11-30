'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  CinematicLetterDrop,
  TacticalSliceText,
} from '@/components/animations/AaaMotionPrimitives';

export interface DeckEventItem {
  id: string;
  slug: string;
  title: string;
  bgImage: string;
  categoryName?: string;
}

interface Offset {
  x: number;
  y: number;
  rotZ: number;
  zIndex: number;
}

interface EventsDeckShowcaseProps {
  events: DeckEventItem[];
}

export function EventsDeckShowcase({ events }: EventsDeckShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { once: true, amount: 'some' });

  const [offsets, setOffsets] = useState<Offset[]>([]);
  const [phase, setPhase] = useState<'stacked' | 'spread'>('stacked');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const measureOffsets = useCallback(() => {
    const grid = gridRef.current;
    const firstCard = cardRefs.current[0];
    if (!grid || !firstCard) return;

    // Anchor deck stack directly at Card 1's position
    const anchorX = firstCard.offsetLeft + firstCard.offsetWidth / 2;
    const anchorY = firstCard.offsetTop + firstCard.offsetHeight / 2;

    const computed: Offset[] = events.map((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el || idx === 0) {
        return { x: 0, y: 0, rotZ: 0, zIndex: events.length };
      }

      const slotCenterX = el.offsetLeft + el.offsetWidth / 2;
      const slotCenterY = el.offsetTop + el.offsetHeight / 2;

      // Subtle fanned cascade tucked behind Card 1
      const fanShiftX = Math.min(idx * 4, 24);
      const fanShiftY = Math.min(idx * 3, 18);

      return {
        x: anchorX - slotCenterX + fanShiftX,
        y: anchorY - slotCenterY + fanShiftY,
        rotZ: Math.min(12, idx * 1.6),
        zIndex: events.length - idx,
      };
    });

    setOffsets(computed);
  }, [events]);

  useLayoutEffect(() => {
    measureOffsets();
    window.addEventListener('resize', measureOffsets);
    return () => window.removeEventListener('resize', measureOffsets);
  }, [measureOffsets]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase('spread');
      return;
    }
    if (isInView && offsets.length > 0) {
      const timer = window.setTimeout(() => {
        setPhase('spread');
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [isInView, offsets.length, prefersReducedMotion]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>, idx: number) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setHoveredIdx(idx);
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  const handleCardPointerLeave = () => {
    setHoveredIdx(null);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto relative z-10">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-14">
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 font-heading">
          {isInView ? (
            <CinematicLetterDrop
              text="EVENTS"
              delayStart={0.05}
              stagger={0.05}
              dropHeight={-42}
            />
          ) : (
            'EVENTS'
          )}
        </h2>

        <TacticalSliceText direction="up" delay={0.18}>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl">
            Explore our official MANZAR 21.0 competition lineup and showcases.
          </p>
        </TacticalSliceText>
      </div>

      {/* MANZAR 21.0 Official Competitions Directory */}
      {events.length > 0 && (
        <div className="mb-16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-4">
            <TacticalSliceText direction="left" delay={0.1}>
              <div>
                <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
                  MANZAR 21.0 COMPETITIONS &amp; SHOWCASES
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Explore all official competitions with complete rulebooks and registration.
                </p>
              </div>
            </TacticalSliceText>
          </div>

          {/* 3D Interactive Flip & Deck Spread Grid — Spreads Smoothly From Card 1 */}
          <div className="relative perspective-[1400px]">
            <div
              ref={gridRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 relative"
            >
              {events.map((event, idx) => {
                const offset = offsets[idx];
                const isStacked = phase === 'stacked' && !!offset && !prefersReducedMotion;
                const isHovered = hoveredIdx === idx && !isStacked && !prefersReducedMotion;

                return (
                  <div
                    key={event.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onPointerMove={(e) => handleCardPointerMove(e, idx)}
                    onPointerLeave={handleCardPointerLeave}
                    className="relative"
                    style={{
                      zIndex: isStacked ? offset?.zIndex ?? events.length - idx : isHovered ? 20 : 1,
                    }}
                  >
                    <motion.div
                      initial={false}
                      animate={
                        isStacked && offset
                          ? {
                              x: offset.x,
                              y: offset.y,
                              rotateZ: offset.rotZ,
                              rotateY: idx === 0 ? -75 : -135,
                              rotateX: 12,
                              scale: idx === 0 ? 0.96 : 0.88,
                              opacity: idx < 5 ? 0.95 : 0.65,
                            }
                          : {
                              x: 0,
                              y: isHovered ? -6 : 0,
                              rotateZ: 0,
                              rotateY: isHovered ? tilt.ry : 0,
                              rotateX: isHovered ? tilt.rx : 0,
                              scale: isHovered ? 1.02 : 1,
                              opacity: 1,
                            }
                      }
                      transition={
                        isHovered
                          ? { duration: 0.18, ease: 'easeOut' }
                          : isStacked
                          ? {
                              duration: 0.4,
                              ease: [0.22, 1, 0.36, 1],
                            }
                          : {
                              type: 'spring',
                              stiffness: 115,
                              damping: 20,
                              mass: 0.95,
                              delay: idx * 0.065,
                            }
                      }
                      className="will-change-transform transform-3d"
                    >
                      <Link
                        href={`/events/${event.slug}`}
                        className="group relative h-70 sm:h-80 rounded-2xl transition-shadow duration-500 flex flex-col justify-end p-5 cursor-pointer shadow-2xl"
                      >
                        {/* Warm White Breathing Edge Glow on Hover */}
                        <div className="absolute inset-[-1.5px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0 rgb-breathing-border" />

                        {/* Default Subtle Dark Border */}
                        <div className="absolute inset-0 rounded-2xl border border-zinc-800/80 transition-opacity duration-300 group-hover:opacity-0 pointer-events-none z-20" />

                        {/* Inner Clipped Surface Container */}
                        <div className="absolute inset-[1.5px] rounded-[14.5px] overflow-hidden pointer-events-none z-0">
                          {/* Matching Background Image with AVIF/WebP optimization */}
                          <Image
                            src={event.bgImage}
                            alt={event.title}
                            fill
                            loading="lazy"
                            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                          />

                          {/* Cinematic Dark Gradient Vignette */}
                          <div className="absolute inset-0 bg-linear-to-t from-black via-black/45 to-black/20 group-hover:from-black group-hover:via-black/60 transition-all duration-500" />

                          {/* Warm White Specular Light Reflection Sweep on Hover */}
                          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-linear-to-r from-transparent via-[#FFF9F0]/15 to-transparent z-10" />
                        </div>

                        {/* Card Footer: Event Name & Hover Reveal Action */}
                        <div className="relative z-10 space-y-1.5 pt-4">
                          <h4 className="text-xl sm:text-2xl font-bold font-heading text-white group-hover:text-[#FFF8EC] transition-colors leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                            {event.title}
                          </h4>
                          <div className="flex items-center gap-1.5 text-xs font-mono text-[#F5EDE0] group-hover:text-white font-semibold transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                            <span>Explore &amp; Register</span>
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="mt-16 text-center">
        <Link
          href="/events"
          className="group relative inline-flex items-center gap-2.5 px-10 py-4 bg-zinc-900 border border-zinc-800 hover:border-[#F5EDE0]/60 hover:bg-zinc-800 text-white rounded-xl transition-all font-bold tracking-widest text-xs uppercase hover:-translate-y-0.5 overflow-hidden"
        >
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-[#FFF9F0]/12 to-transparent pointer-events-none" />
          <span className="relative z-10">Explore Events</span>
          <ArrowRight className="w-3.5 h-3.5 relative z-10 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
