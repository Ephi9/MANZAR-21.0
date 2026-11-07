'use client';

import React, { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useModalDismiss } from '@/hooks/useModalDismiss';

interface MerchModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabelledBy: string;
  maxWidthClass?: string;
  children: ReactNode;
  closeLabel?: string;
}

export function MerchModalShell({
  isOpen,
  onClose,
  ariaLabelledBy,
  maxWidthClass = 'max-w-2xl',
  children,
  closeLabel = 'Close',
}: MerchModalShellProps) {
  useModalDismiss(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={ariaLabelledBy}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            data-lenis-prevent
            className={`relative w-full ${maxWidthClass} rounded-2xl border border-white/15 bg-[#0f1118] p-5 sm:p-8 text-white shadow-2xl z-10 max-h-[92vh] overflow-y-auto`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="absolute right-4 top-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-zinc-300 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
