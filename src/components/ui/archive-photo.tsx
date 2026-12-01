import Image, { type ImageProps } from 'next/image';
import styles from './archive-photo.module.css';

const quarterTurns: Record<string, 'clockwise' | 'counterclockwise'> = {
  '/images/gallery/awaaz/beach-cleanup.jpg': 'clockwise',
  '/images/gallery/awaaz/joy-of-giving.jpg': 'clockwise',
  '/images/gallery/camp/camp-creative-prep.jpg': 'clockwise',
  '/images/gallery/camp/camp-night-vibes.jpg': 'clockwise',
  '/images/gallery/camp/camp-workshop-evening.jpg': 'counterclockwise',
};

export function ArchivePhoto({ src, alt, ...props }: Omit<ImageProps, 'src' | 'fill' | 'width' | 'height'> & { src: string }) {
  const rotation = quarterTurns[src];
  if (!rotation) return <Image src={src} alt={alt} {...props} fill />;

  return (
    <div className={styles.viewport}>
      <div className={styles.frame} data-photo-rotation={rotation}>
        <Image src={src} alt={alt} {...props} fill />
      </div>
    </div>
  );
}
