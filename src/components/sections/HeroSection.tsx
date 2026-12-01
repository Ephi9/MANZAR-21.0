'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CinematicLetterDrop } from '@/components/animations/AaaMotionPrimitives';
import styles from './landing.module.css';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  return (
    <section ref={heroRef} id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.impactLines} aria-hidden="true"><i /><i /><i /></div>
      <div className={styles.heroContent}>
        <h1 id="hero-title" aria-label="Make some noise.">
          <span className={styles.heroLine}><CinematicLetterDrop text="MAKE" delayStart={0.05} stagger={0.035} dropHeight={-30} /></span>
          <span className={styles.heroLine}><CinematicLetterDrop text="SOME" delayStart={0.18} stagger={0.035} dropHeight={-30} /></span>
          <span className={styles.heroAccent}><CinematicLetterDrop text="NOISE." delayStart={0.32} stagger={0.035} dropHeight={-30} /></span>
        </h1>
        <p>The stage is yours. The memories are forever.<br />Find your people at MANZAR, ICT Mumbai’s cultural festival.</p>
        <div className={styles.heroActions}>
          <Link href="/events" className={styles.primaryLink}>Explore the events <ArrowUpRight size={20} aria-hidden="true" /></Link>
          <Link href="/schedule" className={styles.quietLink}>See the schedule <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
      <motion.div className={styles.heroVisual} style={{ y: reducedMotion ? 0 : imageY }}>
        <div className={styles.concertFrame}>
          <div className={styles.concertPhoto}>
            <Image src="/images/ict-mumbai-concert.jpg" alt="A packed concert at ICT Mumbai, lit by pink stage lights" fill priority sizes="(max-width: 700px) 100vw, 48vw" className={styles.coverImage} />
            <div className={styles.photoCaption}><span>GOOD PEOPLE.<br />GREAT ENERGY.</span><ArrowUpRight aria-hidden="true" /></div>
          </div>
        </div>
        <div className={styles.edition}>21<span>.0</span></div>
        <div className={styles.equalizer} aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div>
        <div className={styles.photoNote}>A little louder. A little more alive.</div>
      </motion.div>
      <a href="#events-section" className={styles.scrollLink}><ArrowDown size={16} aria-hidden="true" /> There’s a whole world below</a>
      <div className={styles.heroLocation}>Institute of Chemical Technology<br />Mumbai, India</div>
    </section>
  );
}

export default HeroSection;
