'use client';

import * as React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'solid' | 'gradient' | 'outline';
  tilt?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'solid', tilt = false, children, onAnimationStart, onDragStart, onDragEnd, onDrag, ...props }, ref) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg']);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg']);
    const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ['100%', '0%']);
    const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ['100%', '0%']);

    const rectRef = React.useRef<{ left: number; top: number; width: number; height: number } | null>(null);

    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!tilt) return;
      const rect = e.currentTarget.getBoundingClientRect();
      rectRef.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!tilt) return;
      if (!rectRef.current) {
        const rect = e.currentTarget.getBoundingClientRect();
        rectRef.current = {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        };
      }
      const rect = rectRef.current;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const xPct = mouseX / rect.width - 0.5;
      const yPct = mouseY / rect.height - 0.5;
      x.set(xPct);
      y.set(yPct);
    };

    const handleMouseLeave = () => {
      if (!tilt) return;
      rectRef.current = null;
      x.set(0);
      y.set(0);
    };

    const variants = {
      glass: 'bg-[var(--manzar-bg)]/40 backdrop-blur-md border border-white/10 shadow-xl',
      solid: 'bg-[var(--manzar-card)] border border-[var(--manzar-border)] shadow-sm',
      gradient: 'bg-[var(--manzar-card)] border-transparent bg-clip-padding relative before:absolute before:inset-0 before:-z-10 before:-m-[1px] before:rounded-xl before:bg-gradient-to-r before:from-[var(--manzar-primary)] before:to-[var(--manzar-secondary)]',
      outline: 'bg-transparent border border-[var(--manzar-border)]',
    };

    return (
      <div className={cn('perspective-[1000px] h-full w-full', className)}>
        {tilt ? (
          <motion.div
            ref={ref}
            className={cn(
              'relative rounded-xl overflow-hidden transition-shadow duration-300 hover:shadow-2xl h-full w-full flex flex-col',
              variants[variant]
            )}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            {...(props as any)}
          >
            <motion.div
              className="pointer-events-none absolute inset-0 z-50 opacity-0 mix-blend-overlay transition-opacity group-hover:opacity-100"
              style={{
                background: 'radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 80%)',
                left: glareX,
                top: glareY,
                transform: 'translate(-50%, -50%)',
                width: '200%',
                height: '200%',
              }}
            />
            {children}
          </motion.div>
        ) : (
          <div
            ref={ref}
            className={cn('relative rounded-xl overflow-hidden h-full w-full flex flex-col', variants[variant])}
            {...props}
          >
            {children}
          </div>
        )}
      </div>
    );
  }
);
Card.displayName = 'Card';

export { Card };
