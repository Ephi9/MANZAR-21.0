'use client';

import React, { useState } from 'react';
import { Star, CheckCircle, Quote, Sparkles } from 'lucide-react';
import { MERCH_REVIEWS } from '@/data/merch-data';

export function MerchReviewsSection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'hoodie' | 'bone' | 'noir'>('all');

  const filteredReviews = MERCH_REVIEWS.filter((rev) => {
    if (activeFilter === 'hoodie') return rev.productName.includes('Hoodie');
    if (activeFilter === 'bone') return rev.productName.includes('Bone');
    if (activeFilter === 'noir') return rev.productName.includes('Noir');
    return true;
  });

  return (
    <section className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16 border-t border-white/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-orange-400 font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>COMMUNITY BUZZ & VERIFIED REVIEWS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-heading">
            What the Campus is Saying
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-md">
            Unfiltered feedback from ICT Mumbai students and alumni wearing our 21.0 festival collection.
          </p>
        </div>

        {/* Overall Score Snippet */}
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0c0e14] px-5 py-3 self-start md:self-auto shadow-lg">
          <div className="text-3xl font-extrabold font-mono text-white">4.9</div>
          <div>
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
              Based on 450+ Festival Reservations
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Review Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-6 font-mono text-xs">
        <button
          type="button"
          onClick={() => setActiveFilter('all')}
          className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
            activeFilter === 'all'
              ? 'bg-white text-black shadow'
              : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white'
          }`}
        >
          All Reviews ({MERCH_REVIEWS.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveFilter('hoodie')}
          className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
            activeFilter === 'hoodie'
              ? 'bg-white text-black shadow'
              : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white'
          }`}
        >
          Stencil Hoodie (2)
        </button>
        <button
          type="button"
          onClick={() => setActiveFilter('bone')}
          className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
            activeFilter === 'bone'
              ? 'bg-white text-black shadow'
              : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white'
          }`}
        >
          Resonance Bone Tee (1)
        </button>
        <button
          type="button"
          onClick={() => setActiveFilter('noir')}
          className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
            activeFilter === 'noir'
              ? 'bg-white text-black shadow'
              : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white'
          }`}
        >
          Electric Noir Tee (1)
        </button>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredReviews.map((rev) => (
          <div
            key={rev.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c0e14] p-5 hover:border-orange-500/30 transition-all shadow-md group"
          >
            <div>
              {/* Rating stars & Quote Icon */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(rev.rating) ? 'fill-amber-400' : 'text-zinc-600'
                      }`}
                    />
                  ))}
                </div>
                <Quote className="w-4 h-4 text-zinc-600 group-hover:text-orange-400/60 transition-colors" />
              </div>

              {/* Review Text */}
              <p className="text-xs text-zinc-300 leading-relaxed italic">
                &ldquo;{rev.comment}&rdquo;
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-white/5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white font-mono">{rev.author}</span>
                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                    <CheckCircle className="w-3 h-3" />
                    Verified ICTian
                  </span>
                )}
              </div>
              <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                {rev.role} · {rev.batch}
              </p>
              <span className="mt-1 block text-[10px] text-orange-400/90 font-mono truncate">
                {rev.productName}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MerchReviewsSection;
