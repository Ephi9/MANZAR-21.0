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
  // Desktop vertical peaks & valleys coordinates (viewBox 0 0 900 700)
  deskX: number;
  deskY: number;
  deskType: 'peak' | 'valley';
  // Phone horizontal peaks & valleys coordinates (viewBox 0 0 750 320)
  mobX: number;
  mobY: number;
  mobType: 'peak' | 'valley';
}

export const CHRONOLOGY_STAGES: ChronologyStage[] = [
  {
    id: 1,
    stage: 'STAGE 01',
    title: 'Joy of Giving',
    category: 'AWAAZ CSR',
    dates: '28 Sep – 1 Oct',
    isActive: true,
    venue: 'Godrej Canteen, ICT Mumbai',
    description: 'Annual donation & community drive kicking off the festival season.',
    color: '#10b981',
    glow: 'rgba(16, 185, 129, 0.4)',
    icon: HeartHandshake,
    deskX: 250,
    deskY: 75,
    deskType: 'valley',
    mobX: 75,
    mobY: 70,
    mobType: 'peak',
  },
  {
    id: 2,
    stage: 'STAGE 02',
    title: 'Orientation',
    category: 'INAUGURAL CEREMONY',
    dates: 'Dates TBA',
    venue: 'K.V. Auditorium, ICT Mumbai',
    description: 'Grand fest curtain raiser and freshman induction ceremony.',
    color: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.4)',
    icon: Compass,
    deskX: 650,
    deskY: 185,
    deskType: 'peak',
    mobX: 200,
    mobY: 250,
    mobType: 'valley',
  },
  {
    id: 3,
    stage: 'STAGE 03',
    title: 'Mangrove Cleanup',
    category: 'AWAAZ CSR',
    dates: 'Dates TBA',
    venue: 'Sewri & Mahim Wetlands',
    description: 'Eco-restoration initiative along Mumbai coastal mangrove belts.',
    color: '#14b8a6',
    glow: 'rgba(20, 184, 166, 0.4)',
    icon: Trees,
    deskX: 230,
    deskY: 300,
    deskType: 'valley',
    mobX: 325,
    mobY: 65,
    mobType: 'peak',
  },
  {
    id: 4,
    stage: 'STAGE 04',
    title: 'Manzar Main Event',
    category: 'ARENA FLAGSHIP',
    dates: 'Dates TBA',
    venue: 'ICT Main Football Arena',
    description: 'High-octane multi-day festival arena, competitions & pro-nites.',
    color: '#d946ef',
    glow: 'rgba(217, 70, 239, 0.45)',
    icon: Flame,
    deskX: 670,
    deskY: 420,
    deskType: 'peak',
    mobX: 450,
    mobY: 255,
    mobType: 'valley',
  },
  {
    id: 5,
    stage: 'STAGE 05',
    title: 'Camp',
    category: 'CREATIVE WORKSHOPS',
    dates: 'Dates TBA',
    venue: 'ICT Central Courtyard',
    description: 'Hands-on arts, creative bootcamps and cultural exhibitions.',
    color: '#8b5cf6',
    glow: 'rgba(139, 92, 246, 0.4)',
    icon: Palette,
    deskX: 260,
    deskY: 535,
    deskType: 'valley',
    mobX: 575,
    mobY: 70,
    mobType: 'peak',
  },
  {
    id: 6,
    stage: 'STAGE 06',
    title: 'Beach Cleanup',
    category: 'AWAAZ CSR',
    dates: 'Dates TBA',
    venue: 'Girgaon & Dadar Chowpatty',
    description: 'Post-fest maritime cleanup protecting Mumbai shorelines.',
    color: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.4)',
    icon: Waves,
    deskX: 640,
    deskY: 635,
    deskType: 'peak',
    mobX: 685,
    mobY: 250,
    mobType: 'valley',
  },
];

// Desktop undulating vertical path (peaks & valleys swaying left/right)
const DESKTOP_PATH =
  'M 450 15 C 380 20, 260 35, 250 75 C 240 120, 640 120, 650 185 C 660 250, 220 240, 230 300 C 240 365, 680 355, 670 420 C 660 480, 250 475, 260 535 C 270 595, 630 575, 640 635 C 650 670, 520 685, 450 690';

// Phone undulating horizontal path (peaks & valleys undulating up/down)
const MOBILE_PATH =
  'M 15 160 C 35 110, 55 70, 75 70 C 110 70, 160 250, 200 250 C 240 250, 290 65, 325 65 C 365 65, 410 255, 450 255 C 490 255, 540 70, 575 70 C 610 70, 655 250, 685 250 C 715 250, 735 200, 745 160';

export function RevealingChronologyMap() {
  const [revealedCount, setRevealedCount] = useState(0);
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [isAnimating, setIsAnimating] = useState(true);
  const [animationKey, setAnimationKey] = useState(0);

  // Progressive reveal sequence as the line travels along the path
  useEffect(() => {
    setRevealedCount(0);
    setActiveStageId(1);
    setIsAnimating(true);

    const stepDuration = 900; // ms per stage reveal
    const timers: NodeJS.Timeout[] = [];

    CHRONOLOGY_STAGES.forEach((stage, index) => {
      const timer = setTimeout(() => {
        setRevealedCount(index + 1);
        setActiveStageId(stage.id);
        if (index === CHRONOLOGY_STAGES.length - 1) {
          setIsAnimating(false);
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
    CHRONOLOGY_STAGES.find((s) => s.id === activeStageId) || CHRONOLOGY_STAGES[0];

  return (
    <div className="w-full h-[calc(100dvh-5rem)] max-h-[calc(100dvh-5rem)] flex flex-col justify-between overflow-hidden relative select-none px-3 sm:px-6 py-2 md:py-3">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header bar: Compact, no scroll */}
      <div className="shrink-0 flex items-center justify-between z-20 pb-1 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
            CHRONOLOGY LINEUP
          </span>
          <span className="hidden sm:inline text-xs text-zinc-500 font-mono">•</span>
          <span className="hidden sm:inline text-xs text-zinc-400 font-medium">
            Peaks & Valleys Odyssey
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleReplay}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/60 transition-all hover:scale-105 active:scale-95"
            title="Replay journey"
          >
            <RotateCcw className={`w-3 h-3 text-amber-400 ${isAnimating ? 'animate-spin' : ''}`} />
            <span>{isAnimating ? 'Traveling...' : 'Replay'}</span>
          </button>
          <Link
            href="/events"
            className="hidden sm:flex items-center gap-1 text-xs text-zinc-400 hover:text-amber-300 transition-colors"
          >
            <span>Events</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* ========================================================= */}
      {/* DESKTOP VIEW: VERTICAL PEAKS & VALLEYS UNDULATING LINE   */}
      {/* ========================================================= */}
      <div className="hidden md:flex flex-1 relative items-center justify-center min-h-0 w-full max-w-5xl mx-auto my-auto">
        <svg
          key={`desk-${animationKey}`}
          viewBox="0 0 900 700"
          className="w-full h-full max-h-[calc(100dvh-9rem)] drop-shadow-[0_0_25px_rgba(245,158,11,0.08)]"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Travelling gradient on stroke */}
            <linearGradient id="desktopStrokeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="20%" stopColor="#f59e0b" />
              <stop offset="45%" stopColor="#14b8a6" />
              <stop offset="65%" stopColor="#d946ef" />
              <stop offset="85%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>

            {/* Glowing filter */}
            <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background track (subtle dashed silhouette) */}
          <path
            d={DESKTOP_PATH}
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="3"
            strokeDasharray="6 6"
          />

          {/* Traveling animated line with peaks & valleys */}
          <motion.path
            d={DESKTOP_PATH}
            fill="none"
            stroke="url(#desktopStrokeGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#glowEffect)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 5.4, ease: 'linear' }}
          />

          {/* Loop traveling pulse / comet head after initial reveal */}
          {!isAnimating && (
            <motion.path
              d={DESKTOP_PATH}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="5"
              strokeDasharray="40 600"
              strokeLinecap="round"
              filter="url(#glowEffect)"
              animate={{ strokeDashoffset: [0, -1200] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
          )}

          {/* Stations & Cards (revealed as line reaches each coordinate) */}
          {CHRONOLOGY_STAGES.map((stage) => {
            const isRevealed = stage.id <= revealedCount;
            const isSelected = stage.id === activeStageId;
            const Icon = stage.icon;

            // Valley is on left (card placed to left x=30..220)
            // Peak is on right (card placed to right x=680..870)
            const isValley = stage.deskType === 'valley';

            return (
              <g
                key={stage.id}
                className="cursor-pointer"
                onClick={() => setActiveStageId(stage.id)}
              >
                {/* Node Orb on the Line */}
                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={isRevealed ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ type: 'spring', damping: 15, stiffness: 200 }}
                >
                  {/* Outer pulse wave */}
                  {isRevealed && (
                    <circle
                      cx={stage.deskX}
                      cy={stage.deskY}
                      r="22"
                      fill="none"
                      stroke={stage.color}
                      strokeWidth="1.5"
                      opacity="0.4"
                      className="animate-ping"
                      style={{ transformOrigin: `${stage.deskX}px ${stage.deskY}px` }}
                    />
                  )}

                  {/* Node Background */}
                  <circle
                    cx={stage.deskX}
                    cy={stage.deskY}
                    r={isSelected ? 18 : 15}
                    fill="#09090b"
                    stroke={stage.color}
                    strokeWidth={isSelected ? 3.5 : 2.5}
                    style={{
                      filter: isSelected ? `drop-shadow(0 0 12px ${stage.glow})` : undefined,
                    }}
                  />

                  {/* Station number inside node */}
                  <text
                    x={stage.deskX}
                    y={stage.deskY + 4}
                    textAnchor="middle"
                    fill={stage.color}
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    0{stage.id}
                  </text>
                </motion.g>

                {/* Connecting lead wire from node to card */}
                {isRevealed && (
                  <line
                    x1={stage.deskX}
                    y1={stage.deskY}
                    x2={isValley ? stage.deskX - 35 : stage.deskX + 35}
                    y2={stage.deskY}
                    stroke={stage.color}
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    opacity="0.6"
                  />
                )}

                {/* Floating Station Label Card */}
                <foreignObject
                  x={isValley ? stage.deskX - 250 : stage.deskX + 35}
                  y={stage.deskY - 45}
                  width="215"
                  height="90"
                >
                  <motion.div
                    initial={{ opacity: 0, x: isValley ? 20 : -20 }}
                    animate={isRevealed ? { opacity: 1, x: 0 } : { opacity: 0, x: isValley ? 20 : -20 }}
                    transition={{ duration: 0.4 }}
                    className={`h-full p-2.5 rounded-xl border backdrop-blur-md transition-all text-left flex flex-col justify-center ${
                      isSelected
                        ? 'bg-zinc-950/95 border-amber-400/80 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                        : 'bg-zinc-950/80 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <div className="flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5" style={{ color: stage.color }} />
                        <span
                          className="text-[9px] font-mono font-bold uppercase tracking-wider"
                          style={{ color: stage.color }}
                        >
                          {stage.stage} {stage.deskType === 'peak' ? '• PEAK' : '• VALLEY'}
                        </span>
                      </div>
                      {stage.isActive && (
                        <span className="px-1.5 py-0.2 text-[8px] font-mono font-black uppercase rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                          ACTIVE
                        </span>
                      )}
                    </div>

                    <h4 className="text-xs font-extrabold text-white truncate font-heading tracking-tight">
                      {stage.title}
                    </h4>

                    <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono mt-1">
                      <span className="truncate">{stage.category}</span>
                      <span className="text-zinc-300 font-bold shrink-0">{stage.dates}</span>
                    </div>
                  </motion.div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
      </div>

      {/* ========================================================= */}
      {/* PHONE VIEW: HORIZONTAL PEAKS & VALLEYS UNDULATING LINE   */}
      {/* ========================================================= */}
      <div className="flex md:hidden flex-1 flex-col justify-between min-h-0 w-full py-1">
        {/* SVG Horizontal Wave with Peaks & Valleys */}
        <div className="relative w-full h-52 sm:h-56 shrink-0 my-auto">
          <svg
            key={`mob-${animationKey}`}
            viewBox="0 0 750 320"
            className="w-full h-full drop-shadow-[0_0_15px_rgba(245,158,11,0.1)]"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="mobileStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="20%" stopColor="#f59e0b" />
                <stop offset="45%" stopColor="#14b8a6" />
                <stop offset="65%" stopColor="#d946ef" />
                <stop offset="85%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>

            {/* Inactive silhouette trace */}
            <path
              d={MOBILE_PATH}
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="3"
              strokeDasharray="5 5"
            />

            {/* Traveling horizontal line across peaks & valleys */}
            <motion.path
              d={MOBILE_PATH}
              fill="none"
              stroke="url(#mobileStrokeGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 5.4, ease: 'linear' }}
            />

            {/* Looping pulse */}
            {!isAnimating && (
              <motion.path
                d={MOBILE_PATH}
                fill="none"
                stroke="#fbbf24"
                strokeWidth="5"
                strokeDasharray="30 400"
                strokeLinecap="round"
                animate={{ strokeDashoffset: [0, -800] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
              />
            )}

            {/* Stations on the undulating wave */}
            {CHRONOLOGY_STAGES.map((stage) => {
              const isRevealed = stage.id <= revealedCount;
              const isSelected = stage.id === activeStageId;
              const isPeak = stage.mobType === 'peak';

              return (
                <g
                  key={stage.id}
                  className="cursor-pointer"
                  onClick={() => setActiveStageId(stage.id)}
                >
                  {/* Node Circle */}
                  <motion.g
                    initial={{ scale: 0 }}
                    animate={isRevealed ? { scale: 1 } : { scale: 0 }}
                    transition={{ type: 'spring', damping: 15 }}
                  >
                    {isRevealed && (
                      <circle
                        cx={stage.mobX}
                        cy={stage.mobY}
                        r="20"
                        fill="none"
                        stroke={stage.color}
                        strokeWidth="1.5"
                        opacity="0.4"
                        className="animate-ping"
                        style={{ transformOrigin: `${stage.mobX}px ${stage.mobY}px` }}
                      />
                    )}

                    <circle
                      cx={stage.mobX}
                      cy={stage.mobY}
                      r={isSelected ? 18 : 14}
                      fill="#09090b"
                      stroke={stage.color}
                      strokeWidth={isSelected ? 3.5 : 2.5}
                      style={{
                        filter: isSelected ? `drop-shadow(0 0 10px ${stage.glow})` : undefined,
                      }}
                    />

                    <text
                      x={stage.mobX}
                      y={stage.mobY + 4}
                      textAnchor="middle"
                      fill={stage.color}
                      fontSize="11"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      0{stage.id}
                    </text>

                    {/* Micro Title Tag Above Peak or Below Valley */}
                    <text
                      x={stage.mobX}
                      y={isPeak ? stage.mobY - 22 : stage.mobY + 30}
                      textAnchor="middle"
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

        {/* Mobile Active Stage Detailed Spotlight Card */}
        <div className="shrink-0 w-full pt-1 pb-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="p-3.5 rounded-2xl bg-zinc-950/95 border border-amber-400/40 shadow-xl shadow-amber-950/30 flex flex-col gap-2"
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
                    <span
                      className="text-[10px] font-mono font-bold uppercase tracking-wider block"
                      style={{ color: activeStage.color }}
                    >
                      {activeStage.stage} • {activeStage.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-white leading-tight font-heading">
                      {activeStage.title}
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-black uppercase tracking-wider bg-zinc-900 border border-white/10 text-amber-300">
                    {activeStage.dates}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-zinc-300 leading-snug line-clamp-2">
                {activeStage.description}
              </p>

              <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[10px] font-mono text-zinc-400">
                <div className="flex items-center gap-1.5 truncate">
                  <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                  <span className="truncate">{activeStage.venue}</span>
                </div>
                <span className="text-zinc-500 shrink-0">Stage {activeStage.id} of 6</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer Status Bar: Single screen fit guarantee */}
      <div className="shrink-0 flex items-center justify-between pt-1.5 border-t border-white/5 text-[10px] sm:text-xs text-zinc-500 font-mono">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Stage {revealedCount}/6 revealed</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">Tap any node to view stage details</span>
          <span className="text-amber-400/80">MANZAR 21.0</span>
        </div>
      </div>
    </div>
  );
}
