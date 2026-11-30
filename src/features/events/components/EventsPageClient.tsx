'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Search } from 'lucide-react';
import { EventPreviewCard } from '@/components/events/EventPreviewCard';
import {
  CinematicLetterDrop,
  TacticalSliceText,
} from '@/components/animations/AaaMotionPrimitives';

interface Props {
  initialEvents: any[];
}

export function EventsPageClient({ initialEvents }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const availableCategories = useMemo(() => {
    const map = new Map<string, { slug: string; name: string }>();
    for (const evt of initialEvents) {
      if (evt.category?.slug && evt.category?.name) {
        map.set(evt.category.slug, { slug: evt.category.slug, name: evt.category.name });
      }
    }
    return Array.from(map.values());
  }, [initialEvents]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialEvents.filter((event) => {
      const matchesCategory =
        selectedCategory === 'all' ? true : event.category?.slug === selectedCategory;

      const matchesSearch =
        !q ||
        event.title?.toLowerCase().includes(q) ||
        event.description?.toLowerCase().includes(q) ||
        event.category?.name?.toLowerCase().includes(q) ||
        event.venue?.toLowerCase().includes(q) ||
        event.rulebook?.subtitle?.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [initialEvents, selectedCategory, searchQuery]);

  const activeLineupEvents = useMemo(() => {
    return [
      initialEvents.find((e: any) => e.slug === 'orientation-21'),
      initialEvents.find((e: any) => e.slug === 'manzar-main-event'),
    ].filter(Boolean);
  }, [initialEvents]);

  const isDefaultView = selectedCategory === 'all' && !searchQuery.trim();

  const competitionAndSocialEvents = useMemo(() => {
    const activeSlugs = new Set(['orientation-21', 'manzar-main-event']);
    return filteredEvents.filter((e) => !activeSlugs.has(e.slug));
  }, [filteredEvents]);

  return (
    <div className="space-y-8">
      {/* Sleek toolbar: Search on left, Category Filters below */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">
              <CinematicLetterDrop
                text="MANZAR 21.0 EVENTS & COMPETITIONS"
                delayStart={0.05}
                stagger={0.018}
                dropHeight={-45}
                showImpactRing={false}
              />
            </h1>
            <TacticalSliceText direction="left" delay={0.35}>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Official flagship arena spectacles, inter-college competitions, and community initiatives.
              </p>
            </TacticalSliceText>
          </div>

          {/* Clean Search Input */}
          <div className="relative w-full sm:w-72">
            <Search
              className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search events, categories, or venues"
              placeholder="Search events, venues..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/80 border border-zinc-800/80 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#A06932] transition-colors backdrop-blur-md"
            />
          </div>
        </div>

        {/* Category Quick Filter Strip */}
        {availableCategories.length > 1 && (
          <div
            role="group"
            aria-label="Filter events by category"
            className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#A06932] text-white border-[#A06932] font-semibold'
                  : 'bg-zinc-950/60 text-zinc-400 border-zinc-800/80 hover:text-white hover:border-zinc-700'
              }`}
            >
              All Categories ({initialEvents.length})
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                aria-pressed={selectedCategory === cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#A06932]/25 text-[#A06932] border-[#A06932] font-semibold'
                    : 'bg-zinc-950/60 text-zinc-400 border-zinc-800/80 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* When in default view (All Categories, no search): Display Active Lineup first, then All Competitions & Initiatives */}
      {isDefaultView ? (
        <div className="space-y-12">
          {activeLineupEvents.length > 0 && (
            <div className="space-y-6 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black font-heading text-white">
                    MANZAR 21.0 ACTIVE LINEUP
                  </h2>
                </div>
                <p className="text-xs text-slate-400 max-w-md sm:text-right">
                  Inaugural orientation and flagship cultural arena spectacle.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 [perspective:1200px]">
                {activeLineupEvents.map((event: any, idx: number) => (
                  <motion.div
                    key={event.id}
                    initial={
                      prefersReducedMotion
                        ? false
                        : {
                            opacity: idx === 0 ? 1 : 0,
                            x: idx === 0 ? 0 : idx * -140,
                            y: idx === 0 ? 0 : idx * 6,
                            rotateZ: idx === 0 ? 0 : idx * 3,
                            scale: idx === 0 ? 1 : 0.92,
                          }
                    }
                    animate={{ opacity: 1, x: 0, y: 0, rotateZ: 0, scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 130,
                      damping: 22,
                      delay: 0.08 + idx * 0.08,
                    }}
                  >
                    <EventPreviewCard event={event} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {competitionAndSocialEvents.length > 0 && (
            <div className="space-y-6 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black font-heading text-white">
                    ALL COMPETITIONS &amp; INITIATIVES
                  </h2>
                </div>
                <p className="text-xs text-slate-400 max-w-md sm:text-right">
                  Explore all official competitions with complete rulebooks and registration.
                </p>
              </div>

              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 [perspective:1200px]">
                <AnimatePresence mode="popLayout">
                  {competitionAndSocialEvents.map((event: any, idx: number) => (
                    <motion.div
                      key={event.id}
                      layout
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : {
                              opacity: idx === 0 ? 1 : 0,
                              scale: idx === 0 ? 1 : 0.9,
                              y: idx === 0 ? 0 : -Math.floor(idx / 3) * 40,
                              x: idx === 0 ? 0 : -(idx % 3) * 140,
                              rotateZ: idx === 0 ? 0 : Math.min(10, idx * 1.5),
                            }
                      }
                      whileInView={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        x: 0,
                        rotateZ: 0,
                      }}
                      viewport={{ once: true, amount: 0.08 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{
                        type: 'spring',
                        stiffness: 125,
                        damping: 22,
                        delay: (idx % 6) * 0.065,
                      }}
                    >
                      <EventPreviewCard event={event} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          )}
        </div>
      ) : (
        /* Filtered/Searched Events Grid */
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[40vh]">
          <AnimatePresence mode="popLayout">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                <motion.div
                  key={event.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <EventPreviewCard event={event} />
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center h-64 text-zinc-500 text-base gap-3"
              >
                <span>No events found matching your criteria.</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 text-xs text-zinc-200 hover:border-[#A06932] transition-colors cursor-pointer"
                >
                  Reset filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
