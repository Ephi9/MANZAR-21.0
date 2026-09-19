'use client';
import { motion } from 'framer-motion';

export function MaskedTextReveal({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <div className="flex flex-wrap justify-center overflow-hidden">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: i * 0.1,
            duration: 0.8,
            ease: [0.33, 1, 0.68, 1],
          }}
          className="mr-2 inline-block"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}
