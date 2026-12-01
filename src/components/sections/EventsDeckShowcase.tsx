'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { CSSProperties } from 'react';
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

function CompetitionCard({ event }: { event: DeckEventItem }) {
  return (
    <div
      className={styles.cardFrame}
      style={{ '--card-accent': event.accent } as CSSProperties}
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
    </div>
  );
}

export function EventsDeckShowcase({ events }: { events: DeckEventItem[] }) {
  return (
    <>
      <div className={styles.eventGrid}>
        {events.map((event) => <CompetitionCard key={event.id} event={event} />)}
      </div>
    </>
  );
}
