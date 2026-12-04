'use client';

import { motion, useReducedMotion } from 'framer-motion';
import styles from './registration.module.css';

export function NightPassOffer() {
  const reducedMotion = useReducedMotion();
  const offer = 'Pro Nite: 5–9 confirmed competitions unlock ₹500 entry; 10 competitions unlock ₹400 entry. ICT Mumbai students: complimentary entry.';

  return (
    <div className={styles.offerBanner} role="region" aria-label="Pro Nite entry offer">
      <motion.div
        className={`${styles.offerTrack} ${reducedMotion ? styles.offerTrackStatic : ''}`}
        animate={reducedMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 25 }}
      >
        {[offer, offer].map((text, index) => (
          <span key={index} aria-hidden={index === 1}>{text}<b aria-hidden="true"> ✦</b></span>
        ))}
      </motion.div>
    </div>
  );
}
