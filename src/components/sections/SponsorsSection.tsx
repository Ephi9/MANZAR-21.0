import Image from 'next/image';
import styles from './landing.module.css';

const SPONSORS = [
  { name: 'Phoenix Marketcity', image: '/sponsors/phoenix-marketcity-clean.png' },
  { name: 'Hell Energy', image: '/sponsors/hell-energy-clean.png' },
  { name: 'Krafton', image: '/sponsors/krafton-clean.png' },
  { name: 'Kreative Keeda', image: '/sponsors/kreative-keeda-clean.png', whiteBg: true },
  { name: 'Sohrai Beauty', image: '/sponsors/sohrai-clean.png', whiteBg: true },
  { name: 'Dublin Square', image: '/sponsors/dublin-square-trimmed.png', whiteBg: true },
];

export function SponsorsSection() {
  return (
    <section className={styles.sponsors} aria-labelledby="sponsors-title">
      <h2 id="sponsors-title">Good company, through the editions.</h2>
      <p>A few of the partners who’ve been part of the MANZAR story.</p>
      <div className={styles.sponsorGrid}>
        {SPONSORS.map((sponsor) => (
          <div key={sponsor.name} className={sponsor.whiteBg ? styles.sponsorLight : styles.sponsorLogo}>
            <Image src={sponsor.image} alt={sponsor.name + ', previous MANZAR sponsor'} fill sizes="(max-width: 700px) 25vw, 150px" />
          </div>
        ))}
      </div>
    </section>
  );
}
