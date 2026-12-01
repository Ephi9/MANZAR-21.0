import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Asterisk } from 'lucide-react';
import { HeroSection } from '@/components/sections/HeroSection';
import { EventsPreview } from '@/components/sections/EventsPreview';
import { SponsorsSection } from '@/components/sections/SponsorsSection';
import { MERCH_PRODUCTS } from '@/data/merch-data';
import { SectionEntrance } from '@/components/animations/AaaMotionPrimitives';
import styles from '@/components/sections/landing.module.css';

export default function HomePage() {
  return (
    <div className={styles.landing}>
      <HeroSection />
      <div className={styles.cultureStrip} aria-label="Music, dance, drama, fashion and everything in between">
        <span>MUSIC</span><Asterisk aria-hidden="true" /><span>DANCE</span><Asterisk aria-hidden="true" /><span>DRAMA</span><Asterisk aria-hidden="true" /><span>FASHION</span><Asterisk aria-hidden="true" /><span>YOU.</span>
      </div>
      <Suspense fallback={<section className={styles.eventsSkeleton} aria-label="Loading events" aria-busy="true"><div /><div /><div /></section>}>
        <EventsPreview />
      </Suspense>

      <section className={styles.about} aria-labelledby="about-title">
        <div className={`${styles.aboutPhoto} scroll-kinetic-reveal`}>
          <Image src="/images/gallery/events/crowd-surge.jpg" alt="MANZAR performers celebrating together after taking the stage" fill sizes="(max-width: 700px) 100vw, 45vw" className={styles.coverImage} />
          <span className={styles.photoFooter}>The moments that stay with you.</span>
        </div>
        <SectionEntrance variant="reactor-surge" className={styles.aboutCopy}>
          <h2 id="about-title">NOT JUST<br />A FEST.<br /><span>A FEELING.</span></h2>
          <p>The butterflies before you step on stage. A chorus sung with strangers. Friends who become your loudest cheerleaders.</p>
          <p>That’s MANZAR. A campus coming together to celebrate everything that makes us, us.</p>
          <Link href="/about" className={styles.textLink}>Get to know MANZAR <ArrowUpRight size={20} aria-hidden="true" /></Link>
        </SectionEntrance>
      </section>

      <section className={styles.merch} aria-labelledby="merch-title">
        <SectionEntrance variant="reactor-surge" className={styles.merchCopy}>
          <h2 id="merch-title">TAKE THE<br /><span>FEELING HOME.</span></h2>
          <p>For the campus days, the late nights, and everything after. Meet your next favourite festival fit.</p>
          <Link href="/merch" className={styles.primaryLink}>Shop MANZAR merch <ArrowUpRight size={20} aria-hidden="true" /></Link>
        </SectionEntrance>
        <div className={`${styles.productGrid} scroll-kinetic-reveal`}>
          {MERCH_PRODUCTS.slice(0, 2).map((product) => (
            <Link key={product.id} href="/merch" className={styles.product}>
              <div className={styles.productImage}><Image src={product.images.back} alt={product.name + ', back design'} fill sizes="(max-width: 700px) 45vw, 24vw" /></div>
              <div className={styles.productCaption}><span>{product.colorName}</span><span>₹{product.price}</span></div>
              <span className={styles.productType}>{product.categoryLabel}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.community} aria-labelledby="community-title">
        <SectionEntrance variant="reactor-surge" className={styles.communityCopy}>
          <h2 id="community-title">GOOD TIMES.<br /><span>GREATER IMPACT.</span></h2>
          <p>Some of our best moments happen beyond the stage. Through Awaaz, we show up for our community with cleanups, giving, and a whole lot of heart.</p>
          <Link href="/awaaz" className={styles.textLink}>Discover Awaaz <ArrowUpRight size={20} aria-hidden="true" /></Link>
        </SectionEntrance>
        <div className={`${styles.communityPhoto} scroll-kinetic-reveal`}><Image src="/images/gallery/awaaz/cleanup-volunteers.jpg" alt="Awaaz volunteers working together on a beach cleanup" fill sizes="(max-width: 700px) 100vw, 45vw" className={styles.coverImage} /></div>
      </section>

      <SponsorsSection />
      <section className={styles.finale} aria-labelledby="finale-title">
        <Asterisk className={styles.finaleStar} aria-hidden="true" />
        <h2 id="finale-title">YOUR PEOPLE.<br />YOUR STAGE.<br /><span>YOUR MANZAR.</span></h2>
        <div className={styles.finaleActions}>
          <Link href="/events" className={styles.darkLink}>Find your event <ArrowUpRight size={20} aria-hidden="true" /></Link>
          <Link href="/gallery" className={styles.textLink}>Relive the memories <ArrowUpRight size={20} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
