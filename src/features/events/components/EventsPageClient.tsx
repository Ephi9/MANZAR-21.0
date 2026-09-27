'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { EventPreviewCard } from '@/components/events/EventPreviewCard';

interface Props {
  initialEvents: any[];
}

export function EventsPageClient({ initialEvents }: Props) {
  const [tenureTab, setTenureTab] = useState<'all' | 'current' | 'legacy'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = useMemo(() => {
    return initialEvents.filter((event) => {
      const matchesTenure =
        tenureTab === 'all'
          ? true
          : tenureTab === 'current'
          ? event.isCurrentTenure
          : !event.isCurrentTenure;
      const matchesSearch =
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTenure && matchesSearch;
    });
  }, [initialEvents, tenureTab, searchQuery]);

  const currentTenureEvents = useMemo(
    () => filteredEvents.filter((e) => e.isCurrentTenure),
    [filteredEvents]
  );
  const legacyEvents = useMemo(
    () => filteredEvents.filter((e) => !e.isCurrentTenure),
    [filteredEvents]
  );

  return (
    <div className="space-y-10">
      {/* Sleek unified toolbar: Tabs on left, Search on right */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
        {/* Tenure Switcher */}
        <div className="flex items-center gap-1.5 p-1.5 bg-zinc-950/80 border border-zinc-800/80 rounded-2xl w-full sm:w-fit backdrop-blur-md">
          <button
            onClick={() => setTenureTab('all')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all text-center ${
              tenureTab === 'all'
                ? 'bg-white text-black shadow-md'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            All ({initialEvents.length})
          </button>
          <button
            onClick={() => setTenureTab('current')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black tracking-wider uppercase transition-all text-center ${
              tenureTab === 'current'
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-[0_0_15px_rgba(251,191,36,0.4)]'
                : 'text-amber-400 hover:text-amber-300 hover:bg-amber-400/10'
            }`}
          >
            <span>✨</span> MANZAR 21.0 ({initialEvents.filter(e => e.isCurrentTenure).length})
          </button>
          <button
            onClick={() => setTenureTab('legacy')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all text-center ${
              tenureTab === 'legacy'
                ? 'bg-zinc-800 text-white shadow-md border border-zinc-700'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
            }`}
          >
            <span>🏛️</span> Archive ({initialEvents.filter(e => !e.isCurrentTenure).length})
          </button>
        </div>

        {/* Clean Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search events, venues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400/60 transition-colors backdrop-blur-md"
          />
        </div>
      </div>

      {/* Segregated Content View */}
      {tenureTab === 'all' && !searchQuery ? (
        <div className="space-y-16">
          {/* 1. MANZAR 21.0 Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-amber-400/20 pb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <div>
                <h2 className="text-xl sm:text-2xl font-black font-heading text-white flex items-center gap-2">
                  MANZAR 21.0 <span className="text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-400 border border-amber-400/30">Active &amp; Upcoming</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Official events for MANZAR 21.0. More events releasing soon!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentTenureEvents.map((event) => (
                <motion.div key={event.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <EventPreviewCard event={event} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* 2. Previous Years Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
              <div>
                <h2 className="text-xl sm:text-2xl font-black font-heading text-slate-200 flex items-center gap-2">
                  PREVIOUS YEARS&apos; ARCHIVE <span className="text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">Past Edition Highlights</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Explore legendary flagship concerts, rock battles, and cultural showcases from past editions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {legacyEvents.map((event) => (
                <motion.div key={event.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <EventPreviewCard event={event} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Filtered Grid */
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[40vh]">
          <AnimatePresence mode="popLayout">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                <motion.div
                  key={event.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <EventPreviewCard event={event} />
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center h-64 text-zinc-500 text-base"
              >
                <span>No events found matching your criteria.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
