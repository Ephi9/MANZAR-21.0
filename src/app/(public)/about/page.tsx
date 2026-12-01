import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './about.module.css';

export const metadata = {
  title: 'About | MANZAR 21.0 - ICT Mumbai',
  description: 'Meet MANZAR, the cultural festival of ICT Mumbai. Explore the campus, its creative community, and the AWAAZ social initiatives.',
};

const alumni = [
  ['Mukesh Ambani', '1979'], ['M. M. Sharma', '1958'], ['G. D. Yadav', '1974'],
  ['Narotam Sekhsaria', '1972'], ['M. B. Parekh', '1965'],
];

export default function AboutPage() {
  return <div className={styles.page}>
    <header className={styles.hero}>
      <div className={styles.intro}>
        <h1>A campus.<br />A culture.<br />A little chaos.</h1>
        <p>We are MANZAR, the annual cultural festival of the Institute of Chemical Technology, Mumbai. Built by students. Brought to life by everyone who shows up.</p>
        <Link href="/events" className={styles.button}>Find your event <ArrowUpRight size={19} aria-hidden="true" /></Link>
      </div>
      <figure className={styles.heroImage}>
        <Image src="/images/ict-mumbai-concert.jpg" alt="A crowd filling the ICT Mumbai concert venue beneath pink stage lights" fill priority sizes="(max-width: 760px) 100vw, 58vw" />
        <figcaption>From the first soundcheck to the last encore.</figcaption>
      </figure>
    </header>
    <section className={`${styles.story} scroll-kinetic-reveal`} aria-labelledby="festival-story">
      <h2 id="festival-story">More than what<br />happens on stage.</h2>
      <div><p className={styles.lead}>The rehearsals after class. The crew behind the curtain. That one song an entire room knows by heart.</p><p>MANZAR brings music, dance, fashion, cinema and conversation into the same space. It is a place to try something, find your people, and take a piece of campus life home with you.</p><Link href="/gallery" className={styles.textLink}>See the moments <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    </section>
    <section className={styles.experiences} aria-label="Life at MANZAR">
      <figure className={styles.performance}>
        <Image src="/images/gallery/events/curtain-call.jpg" alt="A dancer performing on the MANZAR stage" fill sizes="(max-width: 760px) 100vw, 42vw" />
        <figcaption>A space to make it your own.</figcaption>
      </figure>
      <div className={styles.experienceList}>
        <Link href="/events"><div><h3>Take the stage</h3><p>Solo performances, team competitions and your next creative challenge.</p></div><ArrowUpRight aria-hidden="true" /></Link>
        <Link href="/schedule"><div><h3>Stay for the night</h3><p>Live performances, shared choruses and a campus that comes alive.</p></div><ArrowUpRight aria-hidden="true" /></Link>
        <Link href="/awaaz"><div><h3>Make a difference</h3><p>Community drives and environmental action through AWAAZ.</p></div><ArrowUpRight aria-hidden="true" /></Link>
      </div>
    </section>
    <section className={styles.institute} aria-labelledby="ict-heading">
      <div><h2 id="ict-heading">Creative energy.<br />Scientific roots.</h2><p>Our home is the Institute of Chemical Technology in Matunga, Mumbai. Established in 1933 as the University Department of Chemical Technology, ICT brings a long tradition of research, education and industry to a campus full of new ideas.</p><p>MANZAR is where that same curiosity finds a different expression.</p></div>
      <div className={styles.alumni}><h3>Part of a remarkable legacy</h3><p>Among ICT Mumbai’s chemical engineering alumni</p><ul>{alumni.map(([name, year]) => <li key={name}><span>{name}</span><span>Class of {year}</span></li>)}</ul></div>
    </section>
    <section className={`${styles.awaaz} scroll-kinetic-reveal`} aria-labelledby="awaaz-heading">
      <div className={styles.awaazImage}><Image src="/images/gallery/awaaz/cleanup-volunteers.jpg" alt="AWAAZ volunteers taking part in a community cleanup" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
      <div className={styles.awaazCopy}><h2 id="awaaz-heading">The impact goes<br />beyond campus.</h2><p>AWAAZ is MANZAR’s social initiative. Through mangrove and beach cleanups, donation drives and health initiatives, students turn the energy of the festival into action for the community.</p><Link href="/awaaz" className={styles.button}>Meet AWAAZ <ArrowUpRight size={19} aria-hidden="true" /></Link></div>
    </section>
    <section className={styles.closing}><h2>There’s a place<br />for you here.</h2><div><Link href="/events" className={styles.button}>Explore events <ArrowUpRight size={19} aria-hidden="true" /></Link><Link href="/schedule" className={styles.textLink}>Plan your visit <ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
  </div>;
}
