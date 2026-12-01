import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getPublishedEvents } from '@/features/events/repository';
import { EventsDeckShowcase, type DeckEventItem } from './EventsDeckShowcase';
import styles from './landing.module.css';

// Online-sourced artwork is stored locally; credits live beside the images.
const FEATURED_EVENTS = [
  { slug: 'bandwars', image: 'bandwars', group: 'Music', accent: '#ff547c', alt: 'A live rock band with guitars and drums under stage lights' },
  { slug: 'street-dance-battle', image: 'street-dance', group: 'Dance', accent: '#bafc50', alt: 'Breakdancers competing in a street dance circle' },
  { slug: 'open-mic', image: 'open-mic', group: 'Music', accent: '#52e8f0', alt: 'A microphone ready for a vocal performance' },
  { slug: 'fashion-show', image: 'fashion', group: 'Fashion', accent: '#ff8adb', alt: 'Fashion portrait against a vibrant teal backdrop' },
  { slug: 'dance-competition', image: 'dance', group: 'Dance', accent: '#ab93ff', alt: 'A contemporary dancer captured in motion' },
  { slug: 'cine-maa', image: 'cinema', group: 'Film', accent: '#ffc267', alt: 'A film clapperboard on a movie set' },
];

export async function EventsPreview() {
  const events = await getPublishedEvents();
  const featured: DeckEventItem[] = FEATURED_EVENTS.flatMap((item) => {
    const event = events.find((candidate) => candidate.slug === item.slug);
    return event ? [{
      id: String(event.id),
      slug: item.slug,
      title: String(event.title),
      categoryName: event.category?.name ? String(event.category.name) : undefined,
      bgImage: '/images/competitions/' + item.image + '.jpg',
      group: item.group,
      accent: item.accent,
      imageAlt: item.alt,
    }] : [];
  });

  return (
    <section id="events-section" className={styles.events} aria-labelledby="events-title">
      <div className={styles.sectionHeading}>
        <h2 id="events-title">FIND YOUR<br /><span>MAIN CHARACTER MOMENT.</span></h2>
        <div><p>Bring your thing. We’ve got a stage for it.</p><Link href="/events" className={styles.textLink}>View all events <ArrowUpRight size={20} aria-hidden="true" /></Link></div>
      </div>
      <EventsDeckShowcase events={featured.slice(0, 3)} />
    </section>
  );
}
