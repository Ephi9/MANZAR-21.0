'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  HeartHandshake,
  Compass,
  Trees,
  Flame,
  Palette,
  Waves,
  ChevronRight,
  LucideIcon,
} from 'lucide-react';

export interface ChronologyStage {
  id: number;
  stage: string;
  title: string;
  category: string;
  dates: string;
  isActive?: boolean;
  venue: string;
  description: string;
  color: string;
  glow: string;
  icon: LucideIcon;
  slug: string;
  // Desktop M-path coordinates (viewBox 0 0 1100 520)
  deskX: number;
  deskY: number;
  cardX: number;
  cardY: number;
  // Mobile vertical M-path coordinates (viewBox 0 0 400 720)
  mobX: number;
  mobY: number;
}

export const CHRONOLOGY_STAGES: ChronologyStage[] = [
  {
    id: 1,
    stage: 'STAGE 01',
    title: 'Joy of Giving',
    category: 'AWAAZ CSR DRIVE',
    dates: '28 Sep – 1 Oct',
    isActive: true,
    venue: 'Godrej Canteen, ICT Mumbai',
    description: 'Annual donation & community drive kicking off the festive season.',
    color: '#10b981',
    glow: 'rgba(16, 185, 129, 0.5)',
    icon: HeartHandshake,
    slug: 'joy-of-giving',
    deskX: 100,
    deskY: 370,
    cardX: 30,
    cardY: 405,
    mobX: 85,
    mobY: 85,
  },
  {
    id: 2,
    stage: 'STAGE 02',
    title: 'Orientation',
    category: 'INAUGURAL CEREMONY',
    dates: 'Dates TBA',
    venue: 'K.V. Auditorium, ICT Mumbai',
    description: 'Grand fest curtain raiser, theme reveals and freshman induction.',
    color: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.5)',
    icon: Compass,
    slug: 'events',
    deskX: 290,
    deskY: 130,
    cardX: 205,
    cardY: 40,
    mobX: 305,
    mobY: 185,
  },
  {
    id: 3,
    stage: 'STAGE 03',
    title: 'Mangrove Cleanup',
    category: 'AWAAZ CSR RESTORATION',
    dates: 'Dates TBA',
    venue: 'Sewri & Mahim Wetlands',
    description: 'Eco-restoration initiative along vital Mumbai coastal mangrove belts.',
    color: '#14b8a6',
    glow: 'rgba(20, 184, 166, 0.5)',
    icon: Trees,
    slug: 'mangrove-cleanup',
    deskX: 490,
    deskY: 350,
    cardX: 405,
    cardY: 385,
    mobX: 85,
    mobY: 305,
  },
  {
    id: 4,
    stage: 'MAIN EVENT',
    title: 'MANZAR 21.0 MAIN EVENT',
    category: 'FLAGSHIP ARENA & PRONITES',
    dates: 'Dates TBA',
    venue: 'ICT Main Football Arena',
    description: 'The monumental 3-day arena spectacle, celebrity pro-nites & battlegrounds.',
    color: '#fbbf24',
    glow: 'rgba(251, 191, 36, 0.7)',
    icon: Flame,
    slug: 'events',
    deskX: 690,
    deskY: 85,
    cardX: 595,
    cardY: 20,
    mobX: 305,
    mobY: 425,
  },
  {
    id: 5,
    stage: 'STAGE 04',
    title: 'Camp',
    category: 'CREATIVE WORKSHOPS & ARTS',
    dates: 'Dates TBA',
    venue: 'ICT Central Courtyard',
    description: 'Hands-on arts, creative masterclasses, and vibrant installations.',
    color: '#8b5cf6',
    glow: 'rgba(139, 92, 246, 0.5)',
    icon: Palette,
    slug: 'events',
    deskX: 870,
    deskY: 295,
    cardX: 785,
    cardY: 330,
    mobX: 85,
    mobY: 535,
  },
  {
    id: 6,
    stage: 'STAGE 05',
    title: 'Beach Cleanup',
    category: 'AWAAZ CSR OUTREACH',
    dates: 'Dates TBA',
    venue: 'Girgaon & Dadar Chowpatty',
    description: 'Post-fest maritime cleanup protecting Mumbai shorelines.',
    color: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.5)',
    icon: Waves,
    slug: 'beach-cleanup-21',
    deskX: 1010,
    deskY: 180,
    cardX: 915,
    cardY: 90,
    mobX: 290,
    mobY: 645,
  },
];

// DESKTOP CALLIGRAPHIC "M" CHRONOLOGY PATH (Continuous flowing letter M inspired by Manzar Logo)
const DESKTOP_M_PATH =
  'M 40 430 C 65 410, 80 390, 100 370 C 150 280, 230 145, 290 130 C 350 115, 430 285, 490 350 C 550 415, 630 115, 690 85 C 750 60, 820 230, 870 295 C 915 350, 965 320, 995 260 C 1015 220, 1015 170, 1010 180 C 1000 205, 1030 230, 1070 240';

// MOBILE CALLIGRAPHIC "M" CHRONOLOGY PATH (Vertical flowing letter M down screen)
const MOBILE_M_PATH =
  'M 45 45 C 60 65, 75 75, 85 85 C 130 125, 260 145, 305 185 C 345 220, 210 270, 85 305 C 15 325, 170 385, 305 425 C 385 450, 225 500, 85 535 C 20 550, 175 615, 290 645 C 325 655, 345 675, 355 695';

export function RevealingChronologyMap() {
  const [revealedCount, setRevealedCount] = useState(0);
  const [activeStageId, setActiveStageId] = useState<number>(4);

  // Progressive reveal sequence along the M calligraphic path
  useEffect(() => {
    setRevealedCount(0);
    setActiveStageId(1);

    const stepDuration = 600; // ms per milestone
    const timers: NodeJS.Timeout[] = [];

    CHRONOLOGY_STAGES.forEach((stage, index) => {
      const timer = setTimeout(() => {
        setRevealedCount(index + 1);
        setActiveStageId(stage.id);
        if (index === CHRONOLOGY_STAGES.length - 1) {
          // Focus on Manzar Main Event crest upon completion
          setActiveStageId(4);
        }
      }, (index + 1) * stepDuration);
      timers.push(timer);
    });

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <div className="w-full h-[calc(100dvh-3.5rem)] sm:h-[calc(100dvh-4rem)] max-h-[calc(100dvh-3.5rem)] sm:max-h-[calc(100dvh-4rem)] flex flex-col justify-between overflow-hidden relative select-none px-3 sm:px-6 py-2">
      {/* Ambient Logo Golden Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[350px] bg-purple-600/8 blur-[150px] rounded-full pointer-events-none" />

      {/* Top Header Bar */}
      <div className="shrink-0 flex items-center justify-between z-20 pb-2 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-xs font-mono font-bold tracking-wider text-amber-400 uppercase">
            CHRONOLOGY TIMELINE
          </span>
          <span className="text-zinc-600 font-mono hidden sm:inline">|</span>
          <span className="text-[11px] font-mono text-zinc-400 hidden sm:inline uppercase">
            MANZAR 21.0 EVENT PATH
          </span>
        </div>

        <Link
          href="/events"
          className="flex items-center gap-1 text-xs text-zinc-400 hover:text-amber-300 transition-colors px-2.5 py-1 rounded-lg hover:bg-white/5"
        >
          <span>All Events</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* ========================================================================= */}
      {/* DESKTOP VIEW: CALLIGRAPHIC "M" CHRONOLOGY LINE (Inspired by Manzar Logo)  */}
      {/* ========================================================================= */}
      <div className="hidden md:flex flex-1 relative items-center justify-center min-h-0 w-full max-w-7xl mx-auto my-auto">
        <svg
          viewBox="0 0 1100 520"
          className="w-full h-full max-h-[calc(100dvh-8rem)] drop-shadow-[0_0_35px_rgba(245,158,11,0.12)]"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Manzar Emblem Gold Calligraphy Gradient */}
            <linearGradient id="manzarMGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="25%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#14b8a6" />
              <stop offset="70%" stopColor="#fbbf24" />
              <stop offset="88%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>

            {/* Radiant Bloom Filter */}
            <filter id="mGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Ambient Guide Conduit */}
          <path
            d={DESKTOP_M_PATH}
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle Dashed Flow Line */}
          <path
            d={DESKTOP_M_PATH}
            fill="none"
            stroke="rgba(245, 158, 11, 0.18)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* MAIN CALLIGRAPHIC "M" LINE */}
          <motion.path
            d={DESKTOP_M_PATH}
            fill="none"
            stroke="url(#manzarMGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#mGlow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.8, ease: 'easeInOut' }}
          />

          {/* Looping Comet Particle on Path */}
          <motion.path
            d={DESKTOP_M_PATH}
            fill="none"
            stroke="#fef08a"
            strokeWidth="4.5"
            strokeDasharray="25 600"
            strokeLinecap="round"
            filter="url(#mGlow)"
            animate={{ strokeDashoffset: [0, -1250] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          />

          {/* ALL 6 STAGE MILESTONES ON THE "M" PATH */}
          {CHRONOLOGY_STAGES.map((stage) => {
            const isRevealed = stage.id <= revealedCount;
            const isSelected = stage.id === activeStageId;
            const isMainEvent = stage.id === 4;
            const Icon = stage.icon;

            return (
              <g
                key={stage.id}
                className="cursor-pointer group"
                onClick={() => setActiveStageId(stage.id)}
              >
                {/* Station Node Orb */}
                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={isRevealed ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ type: 'spring', damping: 14, stiffness: 220 }}
                >
                  {/* Ping shockwave on reveal */}
                  {isRevealed && (
                    <circle
                      cx={stage.deskX}
                      cy={stage.deskY}
                      r={isMainEvent ? 24 : 18}
                      fill="none"
                      stroke={stage.color}
                      strokeWidth="1.5"
                      opacity="0.35"
                      className="animate-ping"
                      style={{ transformOrigin: `${stage.deskX}px ${stage.deskY}px` }}
                    />
                  )}

                  {/* Outer glow ring */}
                  <circle
                    cx={stage.deskX}
                    cy={stage.deskY}
                    r={isSelected ? (isMainEvent ? 22 : 18) : (isMainEvent ? 18 : 14)}
                    fill="#09090b"
                    stroke={stage.color}
                    strokeWidth={isSelected ? 3.5 : 2.5}
                    style={{
                      filter: isSelected ? `drop-shadow(0 0 16px ${stage.glow})` : undefined,
                    }}
                  />

                  {/* Node Milestone Number */}
                  <text
                    x={stage.deskX}
                    y={stage.deskY + 3.5}
                    textAnchor="middle"
                    fill={stage.color}
                    fontSize={isMainEvent ? '11' : '9.5'}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    0{stage.id}
                  </text>
                </motion.g>

                {/* Connecting lead line to card */}
                {isRevealed && (
                  <line
                    x1={stage.deskX}
                    y1={stage.deskY}
                    x2={stage.cardX + 90}
                    y2={stage.cardY + (stage.cardY > stage.deskY ? 0 : 75)}
                    stroke={stage.color}
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    opacity="0.45"
                  />
                )}

                {/* Floating Milestone Card */}
                <foreignObject
                  x={stage.cardX}
                  y={stage.cardY}
                  width={isMainEvent ? '210' : '185'}
                  height={isMainEvent ? '86' : '76'}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className={`h-full p-2.5 rounded-xl border backdrop-blur-md transition-all text-left flex flex-col justify-between ${
                      isSelected
                        ? isMainEvent
                          ? 'bg-amber-950/90 border-amber-400 shadow-[0_0_28px_rgba(251,191,36,0.35)]'
                          : 'bg-zinc-950/95 border-amber-400/80 shadow-[0_0_20px_rgba(245,158,11,0.25)]'
                        : 'bg-zinc-950/80 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <div className="flex items-center gap-1.5">
                          <Icon className="w-3.5 h-3.5" style={{ color: stage.color }} />
                          <span
                            className="text-[8.5px] font-mono font-bold uppercase tracking-wider truncate"
                            style={{ color: stage.color }}
                          >
                            {stage.stage}
                          </span>
                        </div>
                        {isMainEvent ? (
                          <span className="px-1.5 py-0.2 text-[7.5px] font-mono font-black uppercase rounded bg-amber-500/25 text-amber-300 border border-amber-400/40">
                            FLAGSHIP
                          </span>
                        ) : stage.isActive ? (
                          <span className="px-1.5 py-0.2 text-[7.5px] font-mono font-black uppercase rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                            ACTIVE
                          </span>
                        ) : null}
                      </div>

                      <h4 className="text-[11.5px] font-extrabold text-white truncate font-heading tracking-tight leading-tight">
                        {stage.title}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between text-[9px] text-zinc-400 font-mono pt-1 border-t border-white/5">
                      <span className="truncate max-w-[95px]">{stage.category}</span>
                      <span className="text-zinc-200 font-bold shrink-0">{stage.dates}</span>
                    </div>
                  </motion.div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE VIEW: VERTICAL CALLIGRAPHIC "M" TIMELINE (Clean, No bottom card)   */}
      {/* ========================================================================= */}
      <div className="flex md:hidden flex-1 relative items-center justify-center min-h-0 w-full py-1">
        <svg
          viewBox="0 0 400 720"
          className="w-full h-full max-h-[calc(100dvh-6.5rem)] drop-shadow-[0_0_20px_rgba(245,158,11,0.12)]"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="mobMGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="20%" stopColor="#f59e0b" />
              <stop offset="42%" stopColor="#14b8a6" />
              <stop offset="65%" stopColor="#fbbf24" />
              <stop offset="85%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>

          {/* Guide Track */}
          <path
            d={MOBILE_M_PATH}
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="8"
            strokeLinecap="round"
          />

          <path
            d={MOBILE_M_PATH}
            fill="none"
            stroke="rgba(245, 158, 11, 0.18)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />

          {/* Animated Main Vertical M Path */}
          <motion.path
            d={MOBILE_M_PATH}
            fill="none"
            stroke="url(#mobMGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.5, ease: 'easeInOut' }}
          />

          {/* Looping pulse */}
          <motion.path
            d={MOBILE_M_PATH}
            fill="none"
            stroke="#fef08a"
            strokeWidth="4"
            strokeDasharray="20 400"
            strokeLinecap="round"
            animate={{ strokeDashoffset: [0, -850] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />

          {/* Mobile Milestones & Labels (Self-contained, no bottom card) */}
          {CHRONOLOGY_STAGES.map((stage) => {
            const isRevealed = stage.id <= revealedCount;
            const isSelected = stage.id === activeStageId;
            const isMainEvent = stage.id === 4;
            const isOnRight = stage.mobX > 200;

            return (
              <g
                key={stage.id}
                className="cursor-pointer"
                onClick={() => setActiveStageId(stage.id)}
              >
                <motion.g
                  initial={{ scale: 0 }}
                  animate={isRevealed ? { scale: 1 } : { scale: 0 }}
                  transition={{ type: 'spring', damping: 14 }}
                >
                  {isRevealed && (
                    <circle
                      cx={stage.mobX}
                      cy={stage.mobY}
                      r={isMainEvent ? 20 : 16}
                      fill="none"
                      stroke={stage.color}
                      strokeWidth="1.5"
                      opacity="0.35"
                      className="animate-ping"
                      style={{ transformOrigin: `${stage.mobX}px ${stage.mobY}px` }}
                    />
                  )}

                  <circle
                    cx={stage.mobX}
                    cy={stage.mobY}
                    r={isSelected ? (isMainEvent ? 19 : 15) : (isMainEvent ? 16 : 12)}
                    fill="#09090b"
                    stroke={stage.color}
                    strokeWidth={isSelected ? 3.5 : 2}
                    style={{
                      filter: isSelected ? `drop-shadow(0 0 12px ${stage.glow})` : undefined,
                    }}
                  />

                  <text
                    x={stage.mobX}
                    y={stage.mobY + 3.5}
                    textAnchor="middle"
                    fill={stage.color}
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    0{stage.id}
                  </text>

                  {/* Stage Title Beside Node */}
                  <text
                    x={isOnRight ? stage.mobX - 22 : stage.mobX + 22}
                    y={stage.mobY - 4}
                    textAnchor={isOnRight ? 'end' : 'start'}
                    fill={isSelected ? '#ffffff' : '#e4e4e7'}
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    {stage.title}
                  </text>

                  {/* Dates / Category Subtitle Beside Node */}
                  <text
                    x={isOnRight ? stage.mobX - 22 : stage.mobX + 22}
                    y={stage.mobY + 9}
                    textAnchor={isOnRight ? 'end' : 'start'}
                    fill={isSelected ? stage.color : '#a1a1aa'}
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    {stage.dates} • {stage.stage}
                  </text>
                </motion.g>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
