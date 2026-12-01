import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { MANZAR_SECRETARIES } from '@/features/events/constants';
import { CampaignExplorer } from './CampaignExplorer';
import styles from './awaaz.module.css';

export const metadata: Metadata = {
  title: 'AWAAZ | MANZAR 21.0 (ICT Mumbai)',
  description: 'Explore AWAAZ, the student-led social initiative of MANZAR at ICT Mumbai, and get involved in cleanup, donation and community drives.',
};

const email = 'manzarsecretary.ta@ictmumbai.edu.in';

export default function AwaazPage() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <nav className={styles.nav} aria-label="AWAAZ navigation">
            <Link href="/" className={styles.back}><ArrowLeft size={17} aria-hidden="true" /> MANZAR home</Link>
            <a href="#csr-desk" className={styles.back}>Contact AWAAZ <ArrowUpRight size={17} aria-hidden="true" /></a>
          </nav>
          <div className={styles.heroGrid}>
            <div className={styles.intro}>
              <h1>AWAAZ</h1>
              <p className={styles.statement}>Student action.<br />City-wide impact.</p>
              <p>MANZAR’s student-led social initiative brings ICT Mumbai together for coastal cleanups, donation drives and community health camps.</p>
              <a href="#active-initiatives" className={`${styles.action} motion-press`}>Explore initiatives <ArrowDown size={18} aria-hidden="true" /></a>
            </div>
            <figure className={styles.heroPhoto}>
              <Image src="/images/gallery/awaaz/cleanup-volunteers.jpg" alt="AWAAZ volunteers collecting waste along the Mumbai shoreline" fill preload sizes="(max-width: 760px) 100vw, (max-width: 1320px) 58vw, 740px" />
              <figcaption>AWAAZ volunteers at work on Mumbai’s shoreline.</figcaption>
            </figure>
          </div>
        </div>
      </header>

      <div className={styles.wrap}>
        <section className={styles.impact} aria-label="AWAAZ impact">
          <div><strong>400–500</strong><p>student volunteers each year</p></div>
          <div><strong>2+ tonnes</strong><p>of marine debris collected at the Elephanta Island cleanup</p></div>
          <div><p>Students work with community groups and health partners, including JJ Hospital Blood Bank, to run drives across Mumbai.</p></div>
        </section>

        <section id="active-initiatives" className={styles.initiatives} aria-labelledby="campaign-heading">
          <div className={`${styles.sectionIntro} scroll-kinetic-reveal`}>
            <h2 id="campaign-heading">Find an initiative</h2>
            <p>Explore each drive for dates, locations and ways to take part.</p>
          </div>
          <CampaignExplorer />
        </section>

        <section id="csr-desk" className={styles.contact} aria-labelledby="contact-heading">
          <div>
            <h2 id="contact-heading">Get involved</h2>
            <p>Contact the AWAAZ team about volunteering, donating or partnering on a drive.</p>
            <a className={styles.action} href={`mailto:${email}?subject=AWAAZ%20initiative%20inquiry`}><Mail size={18} aria-hidden="true" /> Email the team</a>
          </div>
          <address>
            <a href={`mailto:${email}`}>{email}</a>
            {MANZAR_SECRETARIES.map(({ name, phone, displayPhone }) => (
              <a key={phone} href={`tel:+91${phone}`}><span>{name}</span><span>{displayPhone}</span></a>
            ))}
          </address>
        </section>
      </div>
    </div>
  );
}
