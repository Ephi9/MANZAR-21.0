'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import styles from './awaaz.module.css';

const filters = ['All initiatives', 'Coastal cleanup', 'Community giving', 'Health'] as const;

const campaigns = [
  {
    slug: 'mangrove-cleanup',
    category: 'Coastal cleanup',
    title: 'Mangrove Ecosystem Cleanup',
    image: 'mangrove-cleanup.jpg',
    alt: 'Volunteers gathered with bags of collected waste at a Mumbai cleanup',
    description: 'Help remove litter from Mumbai’s mangrove wetlands and protect coastal habitats.',
    date: 'Date to be announced',
    venue: 'Sewri and Mahim mangrove belts',
  },
  {
    slug: 'beach-cleanup-21',
    category: 'Coastal cleanup',
    title: 'Coastal Beach Cleanup',
    image: 'beach-cleanup.jpg',
    sideways: true,
    alt: 'AWAAZ volunteers taking part in a beach cleanup',
    description: 'Work alongside volunteers to collect and sort waste along the shoreline.',
    date: 'Date to be announced',
    venue: 'Dadar Chowpatty coastline',
  },
  {
    slug: 'joy-of-giving',
    category: 'Community giving',
    title: 'Joy of Giving',
    image: 'blood-stem-cell-donation.jpg',
    alt: 'Students sorting donated clothing',
    description: 'A campus donation drive for clothing, blankets, books and stationery, run with RCKCM.',
    date: '28 September – 2 October 2026 · Concluded',
    venue: 'Godrej Canteen, ICT Mumbai',
  },
  {
    slug: 'blood-donation-camp',
    category: 'Health',
    title: 'Blood & Stem Cell Donation',
    description: 'Donate blood or learn how to join the stem cell donor registry.',
    date: 'Date to be announced',
    venue: 'Health Center and Old Quad, ICT Mumbai',
  },
];

export function CampaignExplorer() {
  const [filter, setFilter] = useState<(typeof filters)[number]>(filters[0]);
  const visible = filter === filters[0] ? campaigns : campaigns.filter(({ category }) => category === filter);

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter AWAAZ initiatives">
        {filters.map((value) => (
          <button key={value} type="button" className="motion-press" aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {value}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? 'initiative' : 'initiatives'} shown</p>
      <div className={styles.campaigns} key={filter}>
        {visible.map((campaign) => (
          <article className={styles.campaign} key={campaign.slug}>
            {campaign.image ? (
              <div className={styles.campaignPhoto}>
                <div className={campaign.sideways ? styles.sidewaysPhoto : styles.photoFrame}>
                  <Image
                    src={`/images/gallery/awaaz/${campaign.image}`}
                    alt={campaign.alt}
                    fill
                    sizes="(max-width: 720px) 100vw, (max-width: 1320px) 50vw, 600px"
                  />
                </div>
              </div>
            ) : (
              <div className={`${styles.campaignPhoto} ${styles.healthArtwork}`} aria-hidden="true" />
            )}
            <div className={styles.campaignBody}>
              <h3>
                <Link href={`/events/${campaign.slug}`} className={styles.campaignLink}>
                  {campaign.title}<ArrowUpRight size={23} aria-hidden="true" />
                </Link>
              </h3>
              <p>{campaign.description}</p>
              <div className={styles.logistics}>
                <span><CalendarDays size={16} aria-hidden="true" />{campaign.date}</span>
                <span><MapPin size={16} aria-hidden="true" />{campaign.venue}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
