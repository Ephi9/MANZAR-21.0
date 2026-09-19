'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, required, ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const [hasValue, setHasValue] = React.useState(false);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      props.onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      setHasValue(!!e.target.value);
      props.onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(!!e.target.value);
      props.onChange?.(e);
    };

    const isFloating = isFocused || hasValue || props.value || props.defaultValue;

    return (
      <div className="relative w-full">
        {label && (
          <motion.label
            initial={false}
            animate={{
              y: isFloating ? -24 : 10,
              scale: isFloating ? 0.85 : 1,
              color: error 
                ? 'var(--manzar-error, #ef4444)' 
                : isFocused 
                  ? 'var(--manzar-primary)' 
                  : 'var(--manzar-text-muted)',
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="absolute left-3 origin-top-left pointer-events-none"
          >
            {label} {required && <span className="text-red-500">*</span>}
          </motion.label>
        )}
        <input
          type={type}
          className={cn(
            'flex h-12 w-full rounded-md border bg-transparent px-3 py-2 text-sm text-[var(--manzar-text)] transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-transparent focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50',
            error
              ? 'border-red-500 focus-visible:ring-red-500'
              : 'border-[var(--manzar-border)] focus-visible:ring-[var(--manzar-primary)]',
            className
          )}
          ref={ref}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          {...props}
        />
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-1 text-xs text-red-500"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };
