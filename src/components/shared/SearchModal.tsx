'use client';

import React, { useState, useEffect, useTransition } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Calendar, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';

interface SearchResult {
  id: string;
  title: string;
  slug: string;
  category?: { name: string; color?: string | null };
  venue: string | null;
  startDate: string | Date;
  registrationFee: number | string;
}

export function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(() => {
      startTransition(async () => {
        try {
          const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
          if (res.ok) {
            const data = await res.json();
            setResults(data.events || []);
          }
        } catch (err) {
          console.error('Search error:', err);
        }
      });
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          data-lenis-prevent
          className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10"
        >
          {/* Search Header */}
          <div className="relative flex items-center px-4 border-b border-slate-800">
            <Search className="w-5 h-5 text-slate-400 mr-3" />
            <input
              type="text"
              aria-label="Search events"
              placeholder="Search events, battles, concerts, competitions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent py-4 text-white placeholder-slate-500 focus:outline-none text-base"
            />
            {query && (
              <button onClick={() => setQuery('')} className="p-1 text-slate-400 hover:text-white mr-2">
                <X className="w-4 h-4" />
              </button>
            )}
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs text-slate-400 bg-slate-800 rounded border border-slate-700">
              ESC
            </kbd>
          </div>

          {/* Results List */}
          <div className="max-h-96 overflow-y-auto p-4 space-y-2">
            {isPending && query && (
              <div className="py-8 text-center text-slate-400 text-sm animate-pulse">
                Searching MANZAR Universe...
              </div>
            )}

            {!isPending && results.length > 0 && (
              <div className="space-y-2">
                {results.map((item) => (
                  <Link
                    key={item.id}
                    href={`/events/${item.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-500/50 hover:bg-slate-800/50 transition-all group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {item.category && (
                          <span
                            className="px-2 py-0.5 text-[10px] font-semibold uppercase rounded-full"
                            style={{
                              backgroundColor: `${item.category.color || '#6366f1'}20`,
                              color: item.category.color || '#6366f1',
                            }}
                          >
                            {item.category.name}
                          </span>
                        )}
                        <h4 className="text-white font-medium group-hover:text-indigo-400 transition-colors">
                          {item.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-400">
                        {item.venue && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-500" />
                            {item.venue}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          {new Date(item.startDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-emerald-400">
                        {Number(item.registrationFee) === 0 ? 'Free' : formatCurrency(Number(item.registrationFee))}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {!isPending && query && results.length === 0 && (
              <div className="py-12 text-center text-slate-500 text-sm">
                No events found matching &quot;{query}&quot;. Try exploring the Event Universe.
              </div>
            )}

            {!query && (
              <div className="py-8 text-center text-slate-500 text-xs">
                Type to search all cultural events, LAN tournaments, fashion shows &amp; debates.
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
