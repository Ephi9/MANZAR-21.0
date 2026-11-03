'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { MERCH_FAQS } from '@/data/merch-data';

export function MerchFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative z-10 w-full max-w-4xl mx-auto px-4 py-16 border-t border-zinc-200">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-orange-600 font-bold mb-1">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Need Answers?</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 font-heading">
          Frequently Asked Questions
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 mt-1">
          Everything you need to know about reserving and collecting your MANZAR 21.0 merchandise.
        </p>
      </div>

      <div className="space-y-3">
        {MERCH_FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="rounded-2xl border border-zinc-200/90 bg-white shadow-sm overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-bold text-zinc-900 hover:text-orange-600 transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 shrink-0 ml-4 ${
                    isOpen ? 'rotate-180 text-orange-400' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-5 sm:px-5 sm:pb-5 text-xs sm:text-sm text-zinc-600 leading-relaxed border-t border-zinc-100 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MerchFaqSection;
