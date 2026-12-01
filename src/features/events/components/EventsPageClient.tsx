'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { EventPreviewCard } from '@/components/events/EventPreviewCard';
import styles from './events-directory.module.css';

interface Props {
  initialEvents: any[];
}

export function EventsPageClient({ initialEvents }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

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
    <div className={styles.directory}>
      <header className={styles.masthead}>
        <div className={styles.intro}>
          <h1 className={styles.title}>THE STAGE<br /><span>IS YOURS.</span></h1>
          <p>Flagship spectacles, competitions, and the moments in between.</p>
        </div>
        <label className={styles.search}>
          <Search aria-hidden="true" />
          <input
            type="search"
            aria-label="Search events, categories, or venues"
            placeholder="Search events, venues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </label>
      </header>

      {availableCategories.length > 1 && (
        <div className={styles.filterRail} role="group" aria-label="Filter events by category">
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`${styles.filterButton} ${selectedCategory === 'all' ? styles.filterActive : ''}`}
          >
            All Categories ({initialEvents.length})
          </button>
          {availableCategories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              aria-pressed={selectedCategory === cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`${styles.filterButton} ${selectedCategory === cat.slug ? styles.filterActive : ''}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {/* When in default view (All Categories, no search): Display Active Lineup first, then All Competitions & Initiatives */}
      {isDefaultView ? (
        <div className={styles.results}>
          {activeLineupEvents.length > 0 && (
            <section className={styles.section} aria-labelledby="active-lineup-title">
              <div className={styles.sectionHeading}>
                <h2 id="active-lineup-title" className={styles.sectionTitle}>Featured events</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {activeLineupEvents.map((event: any) => (
                  <div key={event.id}>
                    <EventPreviewCard event={event} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {competitionAndSocialEvents.length > 0 && (
            <section className={styles.section} aria-labelledby="events-lineup-title">
              <div className={styles.sectionHeading}>
                <h2 id="events-lineup-title" className={styles.sectionTitle}>Competitions &amp; initiatives</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {competitionAndSocialEvents.map((event: any) => (
                    <div key={event.id}>
                      <EventPreviewCard event={event} />
                    </div>
                  ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        /* Filtered/Searched Events Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[40vh]">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                <div key={event.id}>
                  <EventPreviewCard event={event} />
                </div>
              ))
            ) : (
              <div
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
              </div>
            )}
        </div>
      )}
    </div>
  );
}
