'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GeneralRegistrationForm } from '@/components/registration/GeneralRegistrationForm';

export function CTASection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <section id="pre-register" className="py-32 px-4 text-center relative overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-50 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
            Ready to be part of <br />
            MANZAR 21.0?
          </h2>
          <p className="text-xl text-zinc-400">
            Join thousands of others in the biggest cultural fest.
          </p>
          <div className="pt-8">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="px-12 py-5 bg-white text-black text-lg font-bold rounded-xl hover:bg-zinc-200 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:-translate-y-0.5 cursor-pointer inline-block"
            >
              PRE-REGISTER
            </button>
          </div>
        </div>
      </section>

      {/* Modal Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl my-8"
            >
              <GeneralRegistrationForm onClose={() => setIsOpen(false)} isModal={true} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
