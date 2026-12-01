'use client';

import { useState, type PointerEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion, useSpring, type MotionStyle } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import styles from './landing.module.css';

export interface DeckEventItem {
  id: string;
  slug: string;
  title: string;
  bgImage: string;
  categoryName?: string;
  group: string;
  accent: string;
  imageAlt: string;
}

function CompetitionCard({ event, index }: { event: DeckEventItem; index: number }) {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 24 });

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    rotateX.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -8);
    rotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 10);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      className={styles.cardFrame}
      style={{ '--card-accent': event.accent, rotateX: reducedMotion ? 0 : rotateX, rotateY: reducedMotion ? 0 : rotateY } as MotionStyle}
      layout={reducedMotion ? false : 'position'}
      initial={reducedMotion ? false : { opacity: 0.35, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : index * 0.035 }}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <Link href={'/events/' + event.slug} className={styles.eventCard}>
        <div className={styles.eventImage}>
          <Image src={event.bgImage} alt={event.imageAlt} fill sizes="(max-width: 420px) 100vw, (max-width: 700px) 50vw, 33vw" className={styles.coverImage} />
        </div>
        <div className={styles.cardScan} aria-hidden="true" />
        <div className={styles.eventInfo}>
          <h3>{event.title}</h3><p>{event.categoryName}</p>
          <span className={styles.eventCta}>Explore event <ArrowUpRight size={16} aria-hidden="true" /></span>
        </div>
        <span className={styles.eventArrow}><ArrowUpRight size={23} aria-hidden="true" /></span>
      </Link>
    </motion.div>
  );
}

export function EventsDeckShowcase({ events }: { events: DeckEventItem[] }) {
  const [filter, setFilter] = useState('All events');
  const groups = ['All events', ...new Set(events.map((event) => event.group))];
  const filtered = events.filter((event) => filter === 'All events' || event.group === filter);

  return (
    <>
      <div className={styles.eventToolbar}>
        <div className={styles.eventFilters} role="group" aria-label="Competition categories">
          {groups.map((group) => (
            <button key={group} type="button" aria-pressed={filter === group} onClick={() => setFilter(group)}>{group}</button>
          ))}
        </div>
        <p role="status" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'experience' : 'experiences'}</p>
      </div>
      <div className={styles.eventGrid}>
        <AnimatePresence>
          {filtered.map((event, index) => <CompetitionCard key={event.id} event={event} index={index} />)}
        </AnimatePresence>
      </div>
    </>
  );
}
