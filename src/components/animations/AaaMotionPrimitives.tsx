'use client';

import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

/**
 * Silky character-by-character vertical drop & settle reveal ("MANZAR" / hero titles).
 * Uses smooth spring deceleration without growing shockwave rings or harsh flashes.
 */
interface CinematicLetterDropProps {
  text: string;
  className?: string;
  charClassName?: string;
  delayStart?: number;
  stagger?: number;
  dropHeight?: number;
  showImpactRing?: boolean;
  accentColor?: string;
}

export function CinematicLetterDrop({
  text,
  className = '',
  charClassName = '',
  delayStart = 0.06,
  stagger = 0.048,
  dropHeight = -46,
}: CinematicLetterDropProps) {
  const prefersReducedMotion = useReducedMotion();
  const characters = Array.from(text);

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`relative inline-flex items-baseline flex-wrap perspective-[900px] ${className}`}>
      {characters.map((char, idx) => {
        if (char === ' ') {
          return <span key={`sp-${idx}`} className="w-[0.28em]" aria-hidden="true" />;
        }

        const tiltAngle = (idx % 2 === 0 ? -1 : 1) * ((idx % 3) + 1) * 1.8;
        const charDelay = delayStart + idx * stagger;

        return (
          <motion.span
            key={`${char}-${idx}`}
            initial={{
              opacity: 0,
              y: dropHeight,
              scale: 1.24,
              rotateX: 26,
              rotateZ: tiltAngle,
              filter: 'blur(4px)',
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
              rotateZ: 0,
              filter: 'blur(0px)',
            }}
            transition={{
              delay: charDelay,
              type: 'spring',
              stiffness: 185,
              damping: 26,
              mass: 0.95,
            }}
            className={`relative inline-block will-change-transform origin-bottom ${charClassName}`}
          >
            {char}
          </motion.span>
        );
      })}
    </span>
  );
}

/**
 * Silky Tactical Slice Reveal: smooth diagonal polygon clip wipe + gentle settle.
 */
interface TacticalSliceTextProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up';
  delay?: number;
  className?: string;
}

export function TacticalSliceText({
  children,
  direction = 'left',
  delay = 0.2,
  className = '',
}: TacticalSliceTextProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialClip =
    direction === 'left'
      ? 'polygon(0 0, 0 0, 0 100%, 0 100%)'
      : direction === 'right'
      ? 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)'
      : 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)';

  const initialX = direction === 'left' ? -24 : direction === 'right' ? 24 : 0;
  const initialY = direction === 'up' ? 18 : 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: initialX,
        y: initialY,
        clipPath: initialClip,
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: 0,
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      }}
      transition={{
        delay,
        duration: 0.72,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

export type AaaEntranceVariant =
  | 'none'
  | 'shutter'
  | 'blast-door'
  | 'glitch-lock'
  | 'flip-roster'
  | 'reactor-surge'
  | 'terminal-boot';

const SECTION_VARIANTS: Record<AaaEntranceVariant, Variants> = {
  none: { hidden: {}, visible: {} },
  shutter: {
    hidden: {
      opacity: 0,
      clipPath: 'polygon(0 45%, 100% 45%, 100% 55%, 0 55%)',
      scale: 0.975,
    },
    visible: {
      opacity: 1,
      clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)',
      scale: 1,
      transition: { duration: 0.88, ease: [0.22, 1, 0.36, 1] },
    },
  },
  'blast-door': {
    hidden: {
      opacity: 0,
      clipPath: 'inset(0 46% 0 46%)',
      scale: 0.97,
    },
    visible: {
      opacity: 1,
      clipPath: 'inset(0 0% 0 0%)',
      scale: 1,
      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
    },
  },
  'glitch-lock': {
    hidden: {
      opacity: 0,
      x: -24,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
  },
  'flip-roster': {
    hidden: {
      opacity: 0,
      rotateX: -14,
      y: 26,
      scale: 0.96,
    },
    visible: {
      opacity: 1,
      rotateX: 0,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 135, damping: 24 },
    },
  },
  'reactor-surge': {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] },
    },
  },
  'terminal-boot': {
    hidden: {
      opacity: 0,
      y: 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
    },
  },
};

interface SectionEntranceProps {
  children: React.ReactNode;
  variant?: AaaEntranceVariant;
  delay?: number;
  className?: string;
  once?: boolean;
}

/**
 * Smooth scroll-triggered wrapper for sections and modules.
 */
export function SectionEntrance({
  children,
  variant = 'shutter',
  delay = 0,
  className = '',
  once = true,
}: SectionEntranceProps) {
  const prefersReducedMotion = useReducedMotion();

  if (variant === 'none' || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={SECTION_VARIANTS[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 'some' }}
      transition={{ delay }}
      className={`perspective-[1100px] ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Minimal warm-white corner brackets for viewports.
 */
export function HudCornerBrackets({
  colorClass = 'border-[#F5EDE0]/35',
  size = 12,
}: {
  colorClass?: string;
  size?: number;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      <span
        className={`absolute top-2.5 left-2.5 border-t border-l rounded-tl-sm transition-transform duration-500 ease-out group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 ${colorClass}`}
        style={{ width: size, height: size }}
      />
      <span
        className={`absolute top-2.5 right-2.5 border-t border-r rounded-tr-sm transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${colorClass}`}
        style={{ width: size, height: size }}
      />
      <span
        className={`absolute bottom-2.5 left-2.5 border-b border-l rounded-bl-sm transition-transform duration-500 ease-out group-hover:-translate-x-0.5 group-hover:translate-y-0.5 ${colorClass}`}
        style={{ width: size, height: size }}
      />
      <span
        className={`absolute bottom-2.5 right-2.5 border-b border-r rounded-br-sm transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5 ${colorClass}`}
        style={{ width: size, height: size }}
      />
    </div>
  );
}
