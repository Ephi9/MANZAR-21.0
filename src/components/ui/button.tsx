'use client';

import * as React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'glow';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  magnetic?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', magnetic = false, loading = false, children, ...props }, ref) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    
    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

    const rectRef = React.useRef<{ height: number; width: number; left: number; top: number } | null>(null);

    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      rectRef.current = {
        height: rect.height,
        width: rect.width,
        left: rect.left,
        top: rect.top,
      };
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const { clientX, clientY } = e;
      if (!rectRef.current) {
        const rect = e.currentTarget.getBoundingClientRect();
        rectRef.current = {
          height: rect.height,
          width: rect.width,
          left: rect.left,
          top: rect.top,
        };
      }
      const { height, width, left, top } = rectRef.current;
      const middleX = clientX - (left + width / 2);
      const middleY = clientY - (top + height / 2);
      x.set(middleX * 0.3);
      y.set(middleY * 0.3);
    };

    const handleMouseLeave = () => {
      rectRef.current = null;
      x.set(0);
      y.set(0);
    };

    const baseStyles = 'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden active:scale-95';
    
    const variants = {
      default: 'bg-[var(--manzar-primary)] text-white hover:brightness-110',
      secondary: 'bg-[var(--manzar-secondary)] text-white hover:brightness-110',
      outline: 'border border-[var(--manzar-border)] bg-transparent hover:bg-[var(--manzar-bg-muted)]',
      ghost: 'hover:bg-[var(--manzar-bg-muted)] text-[var(--manzar-text)]',
      destructive: 'bg-red-500 text-white hover:bg-red-600',
      glow: 'bg-[var(--manzar-primary)] text-white hover:shadow-[0_0_20px_var(--manzar-primary)] transition-shadow duration-300',
    };

    const sizes = {
      sm: 'h-9 px-3 text-xs',
      md: 'h-10 px-4 py-2',
      lg: 'h-11 px-8 text-base',
      xl: 'h-14 px-10 text-lg',
    };

    const Comp = (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
        {variant === 'glow' && (
          <span className="absolute inset-0 -z-10 rounded-md bg-[var(--manzar-primary)] blur-md opacity-0 transition-opacity duration-300 hover:opacity-50" />
        )}
      </button>
    );

    if (magnetic) {
      return (
        <motion.div
          style={{ x: mouseXSpring, y: mouseYSpring }}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="inline-block"
        >
          {Comp}
        </motion.div>
      );
    }

    return Comp;
  }
);
Button.displayName = 'Button';

export { Button };
