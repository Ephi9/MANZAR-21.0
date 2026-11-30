'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  CinematicLetterDrop,
  SectionEntrance,
} from '@/components/animations/AaaMotionPrimitives';

export function CTASection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="register" className="relative py-28 md:py-36 px-4 sm:px-6 md:px-12 overflow-hidden border-t border-zinc-900 bg-black">
      {/* Subtle warm ambient glow (static, no growing ring) */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[650px] h-[340px] bg-[#F5EDE0]/[0.06] blur-[150px] rounded-full" />
      </div>

      <SectionEntrance variant="reactor-surge" className="relative max-w-4xl mx-auto text-center space-y-8 z-10">
        <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight font-heading leading-[1.08]">
          Ready to be part of <br />
          <span className="text-[#A06932] inline-block">
            <CinematicLetterDrop
              text="MANZAR 21.0?"
              delayStart={0.1}
              stagger={0.04}
              dropHeight={-32}
            />
          </span>
        </h2>

        <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto font-body leading-relaxed">
          Join thousands of participants across India. Register now to secure your competition entries and festival passes for MANZAR 21.0.
        </p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.72, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/register"
            className="relative px-10 py-5 bg-[#A06932] hover:bg-[#b57a3d] text-[#F3EDE2] text-base sm:text-lg font-bold rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer inline-flex items-center gap-3 shadow-[0_0_35px_rgba(160,105,50,0.45)] hover:shadow-[0_0_50px_rgba(160,105,50,0.65)] group font-mono overflow-hidden border border-[#c4894e]/30"
          >
            {/* Dynamic light sheen sweep on hover */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
            <span className="relative z-10">REGISTER FOR COMPETITIONS</span>
            <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1.5" />
          </Link>
          <Link
            href="/cart"
            className="px-8 py-5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#F5EDE0]/35 text-white text-base sm:text-lg font-medium rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer inline-flex items-center gap-3 font-mono"
          >
            <span>Cart &amp; Passes</span>
          </Link>
        </motion.div>
      </SectionEntrance>
    </section>
  );
}

export default CTASection;
