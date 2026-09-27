'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HeartHandshake,
  Compass,
  Trees,
  Flame,
  Palette,
  Waves,
  RotateCcw,
  ChevronRight,
  LucideIcon,
  MapPin,
  GitBranch,
  ArrowRight,
} from 'lucide-react';

export interface ChronologyStage {
  id: number;
  stage: string;
  title: string;
  category: string;
  dates: string;
  isActive?: boolean;
  isBranch?: boolean;
  venue: string;
  description: string;
  color: string;
  glow: string;
  icon: LucideIcon;
  slug: string;
  // Desktop horizontal F1 track coordinates (viewBox 0 0 1100 500)
  deskX: number;
  deskY: number;
  cardX: number;
  cardY: number;
  // Phone vertical F1 track coordinates (viewBox 0 0 400 780)
  mobX: number;
  mobY: number;
}

export const CHRONOLOGY_STAGES: ChronologyStage[] = [
  {
    id: 1,
    stage: 'TURN 01',
    title: 'Joy of Giving',
    category: 'AWAAZ CSR DRIVE',
    dates: '28 Sep – 1 Oct',
    isActive: true,
    venue: 'Godrej Canteen, ICT Mumbai',
    description: 'Annual donation & community drive kicking off the festive season.',
    color: '#10b981',
    glow: 'rgba(16, 185, 129, 0.45)',
    icon: HeartHandshake,
    slug: 'joy-of-giving',
    deskX: 170,
    deskY: 130,
    cardX: 45,
    cardY: 160,
    mobX: 100,
    mobY: 110,
  },
  {
    id: 2,
    stage: 'SECTOR 01',
    title: 'Orientation',
    category: 'INAUGURAL CEREMONY',
    dates: 'Dates TBA',
    venue: 'K.V. Auditorium, ICT Mumbai',
    description: 'Grand fest curtain raiser, theme reveals and freshman induction.',
    color: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.45)',
    icon: Compass,
    slug: 'events',
    deskX: 350,
    deskY: 380,
    cardX: 235,
    cardY: 405,
    mobX: 300,
    mobY: 220,
  },
  {
    id: 3,
    stage: 'CHICANE 02',
    title: 'Mangrove Cleanup',
    category: 'AWAAZ CSR RESTORATION',
    dates: 'Dates TBA',
    venue: 'Sewri & Mahim Wetlands',
    description: 'Eco-restoration initiative along vital Mumbai coastal mangrove belts.',
    color: '#14b8a6',
    glow: 'rgba(20, 184, 166, 0.45)',
    icon: Trees,
    slug: 'mangrove-cleanup',
    deskX: 520,
    deskY: 160,
    cardX: 410,
    cardY: 45,
    mobX: 110,
    mobY: 330,
  },
  {
    id: 4,
    stage: 'GRAND PRIX BRANCH',
    title: 'MANZAR 21.0 MAIN EVENT',
    category: 'ARENA FLAGSHIP & PRONITES',
    dates: 'Dates TBA',
    isBranch: true,
    venue: 'ICT Main Football Arena',
    description: 'The monumental 3-day arena spectacle, celebrity pro-nites & battlegrounds.',
    color: '#d946ef',
    glow: 'rgba(217, 70, 239, 0.6)',
    icon: Flame,
    slug: 'events',
    deskX: 700,
    deskY: 100,
    cardX: 605,
    cardY: 140,
    mobX: 305,
    mobY: 430,
  },
  {
    id: 5,
    stage: 'HAIRPIN 03',
    title: 'Camp',
    category: 'CREATIVE WORKSHOPS & ARTS',
    dates: 'Dates TBA',
    venue: 'ICT Central Courtyard',
    description: 'Hands-on arts, creative masterclasses, and vibrant installations.',
    color: '#8b5cf6',
    glow: 'rgba(139, 92, 246, 0.45)',
    icon: Palette,
    slug: 'events',
    deskX: 810,
    deskY: 390,
    cardX: 715,
    cardY: 405,
    mobX: 110,
    mobY: 540,
  },
  {
    id: 6,
    stage: 'FINISH SECTOR',
    title: 'Beach Cleanup',
    category: 'AWAAZ CSR OUTREACH',
    dates: 'Dates TBA',
    venue: 'Girgaon & Dadar Chowpatty',
    description: 'Post-fest maritime cleanup protecting Mumbai shorelines.',
    color: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.45)',
    icon: Waves,
    slug: 'beach-cleanup-21',
    deskX: 950,
    deskY: 170,
    cardX: 870,
    cardY: 50,
    mobX: 280,
    mobY: 650,
  },
];

// DESKTOP F1 CIRCUIT PATH (Horizontal Progression Across Widescreen, Not Looped)
const DESKTOP_CIRCUIT_PATH =
  'M 40 260 L 110 260 C 110 180, 135 130, 170 130 C 215 130, 250 170, 260 220 C 270 280, 290 380, 350 380 C 410 380, 455 300, 480 230 C 495 180, 505 160, 520 160 C 545 160, 580 200, 610 260 C 650 330, 720 390, 810 390 C 875 390, 905 240, 950 170 C 975 130, 1010 260, 1060 260';

// DESKTOP DEDICATED MANZAR ARENA BRANCH (Forks from Junction 610, 260 to Station 700, 100)
const DESKTOP_MANZAR_BRANCH =
  'M 610 260 C 625 210, 655 130, 700 100 C 725 80, 755 85, 775 105';

// MOBILE F1 CIRCUIT PATH (Vertical Progression Down Smartphone Screen, Not Looped)
const MOBILE_CIRCUIT_PATH =
  'M 200 30 L 200 55 C 200 80, 140 110, 100 110 C 60 110, 80 160, 160 185 C 220 205, 270 195, 300 220 C 335 245, 305 300, 220 315 C 160 325, 125 320, 110 330 C 85 345, 130 375, 200 390 C 230 430, 175 490, 110 540 C 60 575, 140 615, 220 635 C 260 645, 275 640, 280 650 C 290 670, 255 705, 200 735';

// MOBILE DEDICATED MANZAR ARENA BRANCH (Forks from Junction 200, 390 to Station 305, 430)
const MOBILE_MANZAR_BRANCH =
  'M 200 390 C 235 395, 275 410, 305 430 C 325 445, 330 465, 310 480';

export function RevealingChronologyMap() {
  const [revealedCount, setRevealedCount] = useState(0);
  const [activeStageId, setActiveStageId] = useState<number>(4);
  const [isAnimating, setIsAnimating] = useState(true);
  const [animationKey, setAnimationKey] = useState(0);

  // Progressive reveal sequence as the line travels along the track
  useEffect(() => {
    setRevealedCount(0);
    setActiveStageId(1);
    setIsAnimating(true);

    const stepDuration = 800; // ms per station
    const timers: NodeJS.Timeout[] = [];

    CHRONOLOGY_STAGES.forEach((stage, index) => {
      const timer = setTimeout(() => {
        setRevealedCount(index + 1);
        setActiveStageId(stage.id);
        if (index === CHRONOLOGY_STAGES.length - 1) {
          setIsAnimating(false);
          // Focus on Manzar Main Event after completion
          setActiveStageId(4);
        }
      }, (index + 1) * stepDuration);
      timers.push(timer);
    });

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [animationKey]);

  const handleReplay = () => {
    setAnimationKey((prev) => prev + 1);
  };

  const activeStage =
    CHRONOLOGY_STAGES.find((s) => s.id === activeStageId) || CHRONOLOGY_STAGES[3];

  return (
    <div className="w-full h-[calc(100dvh-3.5rem)] sm:h-[calc(100dvh-4rem)] max-h-[calc(100dvh-3.5rem)] sm:max-h-[calc(100dvh-4rem)] flex flex-col justify-between overflow-hidden relative select-none px-3 sm:px-6 py-1 md:py-2">
      {/* Background ambient speed glow */}
      <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-fuchsia-600/6 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[350px] bg-amber-500/6 blur-[140px] rounded-full pointer-events-none" />

      {/* Top Telemetry Bar: Compact, clean, no old headers */}
      <div className="shrink-0 flex items-center justify-between z-20 pb-1.5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px] font-mono font-bold tracking-wider text-emerald-400 uppercase">
            F1 SPRINT TIMELINE
          </span>
          <span className="text-zinc-600 font-mono hidden sm:inline">|</span>
          <span className="text-[10px] font-mono text-zinc-400 hidden sm:inline uppercase">
            POINT-TO-POINT CIRCUIT • MANZAR 21.0
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleReplay}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/60 shadow-sm transition-all hover:scale-105 active:scale-95"
            title="Replay circuit telemetry"
          >
            <RotateCcw className={`w-3 h-3 text-amber-400 ${isAnimating ? 'animate-spin' : ''}`} />
            <span>{isAnimating ? 'Racing...' : 'Replay'}</span>
          </button>
          <Link
            href="/events"
            className="hidden sm:flex items-center gap-1 text-xs text-zinc-400 hover:text-amber-300 transition-colors px-2 py-1 rounded-lg hover:bg-white/5"
          >
            <span>All Events</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* DESKTOP VIEW: HORIZONTAL F1 RACETRACK WITH DEDICATED MANZAR EVENT BRANCH */}
      {/* ========================================================================= */}
      <div className="hidden md:flex flex-1 relative items-center justify-center min-h-0 w-full max-w-7xl mx-auto my-auto">
        <svg
          key={`desk-${animationKey}`}
          viewBox="0 0 1100 500"
          className="w-full h-full max-h-[calc(100dvh-9rem)] drop-shadow-[0_0_35px_rgba(217,70,239,0.08)]"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Horizontal Track Gradient */}
            <linearGradient id="deskTrackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="25%" stopColor="#f59e0b" />
              <stop offset="48%" stopColor="#14b8a6" />
              <stop offset="75%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>

            {/* Manzar Branch Neon Gradient */}
            <linearGradient id="manzarBranchGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="60%" stopColor="#d946ef" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>

            {/* Glowing Bloom Filter */}
            <filter id="circuitGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* F1 Asphalt Track Bed (Dark Wide Base) */}
          <path
            d={DESKTOP_CIRCUIT_PATH}
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={DESKTOP_MANZAR_BRANCH}
            fill="none"
            stroke="rgba(217, 70, 239, 0.08)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* F1 Apex Curb Accents (Red & White Striped Curves) */}
          <path
            d="M 150 130 C 180 120, 210 130, 230 160"
            fill="none"
            stroke="#ef4444"
            strokeWidth="3.5"
            strokeDasharray="5 5"
            opacity="0.8"
          />
          <path
            d="M 330 395 C 360 395, 390 380, 420 350"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="3.5"
            strokeDasharray="5 5"
            opacity="0.8"
          />
          <path
            d="M 500 150 C 520 150, 540 160, 560 180"
            fill="none"
            stroke="#10b981"
            strokeWidth="3.5"
            strokeDasharray="5 5"
            opacity="0.8"
          />
          <path
            d="M 680 90 C 710 85, 740 90, 760 110"
            fill="none"
            stroke="#d946ef"
            strokeWidth="3.5"
            strokeDasharray="5 5"
            opacity="0.9"
          />
          <path
            d="M 780 405 C 810 405, 840 390, 870 350"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="3.5"
            strokeDasharray="5 5"
            opacity="0.8"
          />

          {/* Ghost dashed circuit line */}
          <path
            d={DESKTOP_CIRCUIT_PATH}
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            d={DESKTOP_MANZAR_BRANCH}
            fill="none"
            stroke="rgba(217, 70, 239, 0.25)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* MAIN CIRCUIT: Animated F1 Racing Line */}
          <motion.path
            d={DESKTOP_CIRCUIT_PATH}
            fill="none"
            stroke="url(#deskTrackGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#circuitGlow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4.8, ease: 'linear' }}
          />

          {/* MANZAR BRANCH: Animated Branch Line (Forks Out) */}
          <motion.path
            d={DESKTOP_MANZAR_BRANCH}
            fill="none"
            stroke="url(#manzarBranchGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            filter="url(#circuitGlow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: revealedCount >= 4 ? 1 : 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />

          {/* Traveling Comet Particles on Loop after initial trace */}
          {!isAnimating && (
            <>
              <motion.path
                d={DESKTOP_CIRCUIT_PATH}
                fill="none"
                stroke="#ffffff"
                strokeWidth="5"
                strokeDasharray="30 700"
                strokeLinecap="round"
                filter="url(#circuitGlow)"
                animate={{ strokeDashoffset: [0, -1400] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d={DESKTOP_MANZAR_BRANCH}
                fill="none"
                stroke="#fdf4ff"
                strokeWidth="5"
                strokeDasharray="25 400"
                strokeLinecap="round"
                filter="url(#circuitGlow)"
                animate={{ strokeDashoffset: [0, -500] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
              />
            </>
          )}

          {/* Start Grid & Finish Line Markers */}
          <g transform="translate(20, 240)">
            <rect x="0" y="0" width="16" height="40" rx="3" fill="#18181b" stroke="#10b981" strokeWidth="1.5" />
            <text x="8" y="24" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">
              🏁
            </text>
            <text x="8" y="52" textAnchor="middle" fill="#a1a1aa" fontSize="8" fontWeight="bold" fontFamily="monospace">
              START
            </text>
          </g>

          <g transform="translate(1060, 240)">
            <rect x="0" y="0" width="16" height="40" rx="3" fill="#18181b" stroke="#06b6d4" strokeWidth="1.5" />
            <text x="8" y="24" textAnchor="middle" fill="#06b6d4" fontSize="9" fontWeight="bold" fontFamily="monospace">
              🏁
            </text>
            <text x="8" y="52" textAnchor="middle" fill="#a1a1aa" fontSize="8" fontWeight="bold" fontFamily="monospace">
              FINISH
            </text>
          </g>

          {/* Branch Fork Junction Indicator */}
          <g transform="translate(600, 280)">
            <motion.g
              initial={{ opacity: 0 }}
              animate={revealedCount >= 4 ? { opacity: 1 } : { opacity: 0 }}
            >
              <rect x="-8" y="-6" width="60" height="18" rx="9" fill="#2e1065" stroke="#d946ef" strokeWidth="1" />
              <text x="22" y="6" textAnchor="middle" fill="#f0abfc" fontSize="7.5" fontWeight="bold" fontFamily="monospace">
                ▲ FORK
              </text>
            </motion.g>
          </g>

          {/* ALL STAGES (NODES & FLOATING CARDS) */}
          {CHRONOLOGY_STAGES.map((stage) => {
            const isRevealed = stage.id <= revealedCount;
            const isSelected = stage.id === activeStageId;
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
                  {/* Ping shockwave */}
                  {isRevealed && (
                    <circle
                      cx={stage.deskX}
                      cy={stage.deskY}
                      r="22"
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
                    r={isSelected ? 19 : 15}
                    fill="#09090b"
                    stroke={stage.color}
                    strokeWidth={isSelected ? 3.5 : 2.5}
                    style={{
                      filter: isSelected ? `drop-shadow(0 0 14px ${stage.glow})` : undefined,
                    }}
                  />

                  {/* Node Icon or Number */}
                  <text
                    x={stage.deskX}
                    y={stage.deskY + 4}
                    textAnchor="middle"
                    fill={stage.color}
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    0{stage.id}
                  </text>
                </motion.g>

                {/* Connecting lead line */}
                {isRevealed && (
                  <line
                    x1={stage.deskX}
                    y1={stage.deskY}
                    x2={stage.cardX + 90}
                    y2={stage.cardY + (stage.cardY > stage.deskY ? 0 : 75)}
                    stroke={stage.color}
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    opacity="0.5"
                  />
                )}

                {/* Floating Telemetry Card */}
                <foreignObject
                  x={stage.cardX}
                  y={stage.cardY}
                  width={stage.isBranch ? '215' : '190'}
                  height={stage.isBranch ? '86' : '78'}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className={`h-full p-2.5 rounded-xl border backdrop-blur-md transition-all text-left flex flex-col justify-between ${
                      isSelected
                        ? stage.isBranch
                          ? 'bg-fuchsia-950/90 border-fuchsia-400 shadow-[0_0_25px_rgba(217,70,239,0.35)]'
                          : 'bg-zinc-950/95 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.25)]'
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
                        {stage.isBranch ? (
                          <span className="px-1.5 py-0.2 text-[7.5px] font-mono font-black uppercase rounded bg-fuchsia-500/25 text-fuchsia-300 border border-fuchsia-400/40">
                            BRANCH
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
                      <span className="truncate max-w-[100px]">{stage.category}</span>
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
      {/* PHONE VIEW: VERTICAL F1 RACETRACK WITH DEDICATED MANZAR EVENT BRANCH      */}
      {/* ========================================================================= */}
      <div className="flex md:hidden flex-1 flex-col justify-between min-h-0 w-full py-1">
        {/* SVG Vertical F1 Circuit */}
        <div className="relative w-full h-[54vh] shrink-0 my-auto">
          <svg
            key={`mob-${animationKey}`}
            viewBox="0 0 400 780"
            className="w-full h-full drop-shadow-[0_0_20px_rgba(217,70,239,0.1)]"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="mobTrackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="25%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#14b8a6" />
                <stop offset="75%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>

              <linearGradient id="mobBranchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="60%" stopColor="#d946ef" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>

            {/* F1 Asphalt Base */}
            <path
              d={MOBILE_CIRCUIT_PATH}
              fill="none"
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d={MOBILE_MANZAR_BRANCH}
              fill="none"
              stroke="rgba(217, 70, 239, 0.08)"
              strokeWidth="10"
              strokeLinecap="round"
            />

            {/* Ghost Track */}
            <path
              d={MOBILE_CIRCUIT_PATH}
              fill="none"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <path
              d={MOBILE_MANZAR_BRANCH}
              fill="none"
              stroke="rgba(217, 70, 239, 0.25)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />

            {/* Animated Main Vertical Circuit */}
            <motion.path
              d={MOBILE_CIRCUIT_PATH}
              fill="none"
              stroke="url(#mobTrackGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4.8, ease: 'linear' }}
            />

            {/* Animated Mobile Manzar Branch */}
            <motion.path
              d={MOBILE_MANZAR_BRANCH}
              fill="none"
              stroke="url(#mobBranchGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: revealedCount >= 4 ? 1 : 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />

            {/* Looping pulse */}
            {!isAnimating && (
              <>
                <motion.path
                  d={MOBILE_CIRCUIT_PATH}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="4.5"
                  strokeDasharray="25 600"
                  strokeLinecap="round"
                  animate={{ strokeDashoffset: [0, -1200] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                />
                <motion.path
                  d={MOBILE_MANZAR_BRANCH}
                  fill="none"
                  stroke="#fdf4ff"
                  strokeWidth="4.5"
                  strokeDasharray="20 300"
                  strokeLinecap="round"
                  animate={{ strokeDashoffset: [0, -400] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                />
              </>
            )}

            {/* Start & Finish Labels */}
            <text x="200" y="20" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">
              🏁 START
            </text>
            <text x="200" y="760" textAnchor="middle" fill="#06b6d4" fontSize="9" fontWeight="bold" fontFamily="monospace">
              🏁 FINISH
            </text>

            {/* Branch Fork Indicator on Mobile */}
            <g transform="translate(195, 385)">
              <motion.g
                initial={{ opacity: 0 }}
                animate={revealedCount >= 4 ? { opacity: 1 } : { opacity: 0 }}
              >
                <rect x="-6" y="-6" width="50" height="15" rx="7.5" fill="#2e1065" stroke="#d946ef" strokeWidth="0.8" />
                <text x="19" y="4.5" textAnchor="middle" fill="#f0abfc" fontSize="6.5" fontWeight="bold" fontFamily="monospace">
                  ▲ FORK
                </text>
              </motion.g>
            </g>

            {/* Station Nodes & Micro-Tags */}
            {CHRONOLOGY_STAGES.map((stage) => {
              const isRevealed = stage.id <= revealedCount;
              const isSelected = stage.id === activeStageId;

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
                        r="18"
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
                      r={isSelected ? 16 : 13}
                      fill="#09090b"
                      stroke={stage.color}
                      strokeWidth={isSelected ? 3.5 : 2}
                      style={{
                        filter: isSelected ? `drop-shadow(0 0 10px ${stage.glow})` : undefined,
                      }}
                    />

                    <text
                      x={stage.mobX}
                      y={stage.mobY + 3.5}
                      textAnchor="middle"
                      fill={stage.color}
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      0{stage.id}
                    </text>

                    {/* Micro Station Label alongside node */}
                    <text
                      x={stage.mobX > 200 ? stage.mobX - 22 : stage.mobX + 22}
                      y={stage.mobY + 3.5}
                      textAnchor={stage.mobX > 200 ? 'end' : 'start'}
                      fill={isSelected ? '#ffffff' : '#a1a1aa'}
                      fontSize="9"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      fontFamily="sans-serif"
                    >
                      {stage.title}
                    </text>
                  </motion.g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile Spotlight Card for Selected Stage */}
        <div className="shrink-0 w-full pt-1 pb-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className={`p-3 rounded-2xl border flex flex-col gap-2 ${
                activeStage.isBranch
                  ? 'bg-fuchsia-950/90 border-fuchsia-500 shadow-xl shadow-fuchsia-950/50'
                  : 'bg-zinc-950/95 border-amber-400/50 shadow-xl shadow-amber-950/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center border"
                    style={{
                      borderColor: activeStage.color,
                      backgroundColor: `${activeStage.color}15`,
                    }}
                  >
                    <activeStage.icon className="w-4 h-4" style={{ color: activeStage.color }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="text-[9.5px] font-mono font-bold uppercase tracking-wider block"
                        style={{ color: activeStage.color }}
                      >
                        {activeStage.stage}
                      </span>
                      {activeStage.isBranch && (
                        <span className="px-1.5 py-0.2 text-[8px] font-mono font-black uppercase rounded bg-fuchsia-500/25 text-fuchsia-300 border border-fuchsia-400/40">
                          BRANCH
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs font-extrabold text-white leading-tight font-heading truncate max-w-[200px]">
                      {activeStage.title}
                    </h3>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded-md text-[9px] font-mono font-black uppercase bg-zinc-900 border border-white/10 text-amber-300">
                  {activeStage.dates}
                </span>
              </div>

              <p className="text-[10.5px] text-zinc-300 leading-snug line-clamp-2">
                {activeStage.description}
              </p>

              <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[9.5px] font-mono text-zinc-400">
                <div className="flex items-center gap-1.5 truncate">
                  <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                  <span className="truncate">{activeStage.venue}</span>
                </div>
                <Link
                  href={activeStage.slug === 'joy-of-giving' || activeStage.slug === 'mangrove-cleanup' || activeStage.slug === 'beach-cleanup-21' ? `/awaaz` : `/events`}
                  className="flex items-center gap-1 text-amber-400 hover:text-white font-bold shrink-0"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer Status Bar: Single screen fit guarantee */}
      <div className="shrink-0 flex items-center justify-between pt-1 border-t border-white/5 text-[9.5px] sm:text-xs text-zinc-500 font-mono">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Stage {revealedCount}/6 reached</span>
          {revealedCount >= 4 && (
            <span className="hidden sm:inline-flex items-center gap-1 text-fuchsia-400 text-[10px]">
              <GitBranch className="w-3 h-3" />
              <span>Manzar Arena Branch Active</span>
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">Tap any node to spotlight stage</span>
          <span className="text-amber-400/80 font-bold">MANZAR 21.0</span>
        </div>
      </div>
    </div>
  );
}
