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
  // Desktop M-path coordinates (viewBox 0 0 1100 530)
  deskX: number;
  deskY: number;
  cardX: number;
  cardY: number;
  // Mobile vertical M-path coordinates (viewBox 0 0 390 690)
  mobX: number;
  mobY: number;
  mobCardY: number;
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
    deskX: 110,
    deskY: 330,
    cardX: 25,
    cardY: 415,
    mobX: 52,
    mobY: 65,
    mobCardY: 32,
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
    deskX: 300,
    deskY: 170,
    cardX: 205,
    cardY: 30,
    mobX: 78,
    mobY: 171,
    mobCardY: 138,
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
    deskY: 360,
    cardX: 395,
    cardY: 420,
    mobX: 46,
    mobY: 277,
    mobCardY: 244,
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
    deskX: 700,
    deskY: 140,
    cardX: 595,
    cardY: 15,
    mobX: 82,
    mobY: 385,
    mobCardY: 348,
  },
  {
    id: 5,
    stage: 'STAGE 04',
    title: 'Manzar Camp',
    category: 'CREATIVE WORKSHOPS & ARTS',
    dates: 'Dates TBA',
    venue: 'ICT Central Courtyard',
    description: 'Hands-on arts, creative masterclasses, and vibrant installations.',
    color: '#8b5cf6',
    glow: 'rgba(139, 92, 246, 0.5)',
    icon: Palette,
    slug: 'camp-21',
    deskX: 870,
    deskY: 330,
    cardX: 780,
    cardY: 415,
    mobX: 48,
    mobY: 493,
    mobCardY: 460,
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
    deskY: 210,
    cardX: 915,
    cardY: 40,
    mobX: 74,
    mobY: 599,
    mobCardY: 566,
  },
];

// DESKTOP CALLIGRAPHIC "M" CHRONOLOGY PATH (Continuous flowing letter M inspired by Manzar Logo)
const DESKTOP_M_PATH =
  'M 45 310 C 65 330, 85 335, 110 330 C 160 250, 240 175, 300 170 C 360 165, 430 310, 490 360 C 550 410, 640 170, 700 140 C 760 110, 820 270, 870 330 C 915 345, 960 315, 990 260 C 1005 230, 1010 195, 1010 210 C 1010 230, 1035 255, 1065 260';

// MOBILE CALLIGRAPHIC "M" CHRONOLOGY PATH (Vertical flowing letter M down left spine)
const MOBILE_M_PATH =
  'M 32 28 C 38 42, 45 52, 52 65 C 62 82, 78 125, 78 171 C 78 215, 46 235, 46 277 C 46 320, 82 340, 82 385 C 82 430, 48 450, 48 493 C 48 535, 70 560, 74 599 C 76 625, 55 650, 42 642 C 30 635, 34 610, 48 605 C 60 600, 72 615, 80 635';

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
      <div className="shrink-0 flex items-center justify-end z-20 pb-2 border-b border-white/5">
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
          viewBox="0 0 1100 530"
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

                  {/* Glowing Node Inner Core */}
                  <circle
                    cx={stage.deskX}
                    cy={stage.deskY}
                    r={isSelected ? (isMainEvent ? 7 : 5) : (isMainEvent ? 5 : 4)}
                    fill={stage.color}
                  />
                </motion.g>

                {/* Connecting lead line to card */}
                {isRevealed && (
                  <line
                    x1={stage.deskX}
                    y1={stage.cardY > stage.deskY ? stage.deskY + (isMainEvent ? 20 : 16) : stage.deskY - (isMainEvent ? 20 : 16)}
                    x2={stage.deskX}
                    y2={stage.cardY > stage.deskY ? stage.cardY : stage.cardY + (isMainEvent ? 86 : 76)}
                    stroke={stage.color}
                    strokeWidth="1.2"
                    strokeDasharray="2 3"
                    opacity={isSelected ? '0.75' : '0.4'}
                  />
                )}

                {/* Floating Milestone Card */}
                <foreignObject
                  x={stage.cardX}
                  y={stage.cardY}
                  width={isMainEvent ? '215' : '185'}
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
                            {stage.category}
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
      {/* MOBILE VIEW: VERTICAL CALLIGRAPHIC "M" TIMELINE (Guaranteed Zero Overlap) */}
      {/* ========================================================================= */}
      <div className="flex md:hidden flex-1 relative items-center justify-center min-h-0 w-full py-1">
        <svg
          viewBox="0 0 390 690"
          className="w-full h-full max-h-[calc(100dvh-5.5rem)] drop-shadow-[0_0_20px_rgba(245,158,11,0.12)]"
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

          {/* Mobile Milestones, Tethers & Sleek Cards */}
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

                  {/* Outer glow ring */}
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

                  {/* Glowing Node Inner Core */}
                  <circle
                    cx={stage.mobX}
                    cy={stage.mobY}
                    r={isSelected ? (isMainEvent ? 6 : 4.5) : (isMainEvent ? 4.5 : 3.5)}
                    fill={stage.color}
                  />
                </motion.g>

                {/* Horizontal Lead Tether from Node to Card */}
                {isRevealed && (
                  <line
                    x1={stage.mobX + (isMainEvent ? 18 : 14)}
                    y1={stage.mobY}
                    x2={118}
                    y2={stage.mobY}
                    stroke={stage.color}
                    strokeWidth="1.2"
                    strokeDasharray="2 3"
                    opacity={isSelected ? '0.75' : '0.4'}
                  />
                )}

                {/* Floating Milestone Card for Mobile */}
                <foreignObject
                  x={118}
                  y={stage.mobCardY}
                  width="256"
                  height={isMainEvent ? '74' : '66'}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`h-full p-2 rounded-xl border backdrop-blur-md transition-all text-left flex flex-col justify-between ${
                      isSelected
                        ? isMainEvent
                          ? 'bg-amber-950/90 border-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.35)]'
                          : 'bg-zinc-950/95 border-amber-400/80 shadow-[0_0_18px_rgba(245,158,11,0.25)]'
                        : 'bg-zinc-950/80 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: stage.color }} />
                          <span
                            className="text-[8px] font-mono font-bold uppercase tracking-wider truncate"
                            style={{ color: stage.color }}
                          >
                            {stage.category}
                          </span>
                        </div>
                        {isMainEvent ? (
                          <span className="px-1.5 py-0.5 text-[7px] font-mono font-black uppercase rounded bg-amber-500/25 text-amber-300 border border-amber-400/40 shrink-0">
                            FLAGSHIP
                          </span>
                        ) : stage.isActive ? (
                          <span className="px-1.5 py-0.5 text-[7px] font-mono font-black uppercase rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shrink-0">
                            ACTIVE
                          </span>
                        ) : null}
                      </div>

                      <h4 className="text-[11px] font-extrabold text-white truncate font-heading tracking-tight leading-tight">
                        {stage.title}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between text-[8.5px] text-zinc-400 font-mono pt-1 border-t border-white/5">
                      <span className="truncate max-w-[130px]">{stage.venue}</span>
                      <span className="text-zinc-200 font-bold shrink-0">{stage.dates}</span>
                    </div>
                  </motion.div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
