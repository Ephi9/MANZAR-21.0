'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArchivePhoto } from './archive-photo';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import styles from './bento-gallery.module.css';

export type ImageItem = {
  id: number | string;
  title: string;
  desc: string;
  url: string;
  span: string;
};

interface InteractiveImageBentoGalleryProps {
  imageItems: ImageItem[];
  title: string;
}

function ImageModal({ item, index, count, onClose, onNavigate }: {
  item: ImageItem;
  index: number;
  count: number;
  onClose: () => void;
  onNavigate: (direction: number) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'Tab') {
      const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)');
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      onNavigate(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <motion.dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby="gallery-image-title"
      aria-describedby="gallery-image-description"
      data-lenis-prevent
      initial={{ opacity: reducedMotion ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.18 }}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={handleKey}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <header className={styles.modalHeader}>
        <div><p>{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</p><h2 id="gallery-image-title">{item.title}</h2></div>
        <button type="button" onClick={onClose} aria-label="Close image view"><X size={22} aria-hidden="true" /></button>
      </header>
      <motion.figure className={styles.modalFigure} key={item.id} initial={{ opacity: reducedMotion ? 1 : 0.5 }} animate={{ opacity: 1 }}>
        <ArchivePhoto src={item.url} alt={item.title} sizes="(max-width: 1100px) 95vw, 1100px" className={styles.expandedImage} />
      </motion.figure>
      <div className={styles.modalFooter}>
        <p id="gallery-image-description">{item.desc}</p>
        <div className={styles.modalNavigation}>
          <button type="button" disabled={count < 2} onClick={() => onNavigate(-1)} aria-label="Previous image"><ChevronLeft size={22} aria-hidden="true" /></button>
          <button type="button" disabled={count < 2} onClick={() => onNavigate(1)} aria-label="Next image"><ChevronRight size={22} aria-hidden="true" /></button>
        </div>
      </div>
    </motion.dialog>
  );
}

export default function InteractiveImageBentoGallery({ imageItems, title }: InteractiveImageBentoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [dragConstraint, setDragConstraint] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const x = useMotionValue(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const grid = gridRef.current;
    if (!container || !grid) return;
    function measure() {
      const constraint = Math.min(0, container!.clientWidth - grid!.scrollWidth);
      setDragConstraint(constraint);
      x.stop();
      x.set(Math.max(constraint, Math.min(0, x.get())));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(grid);
    return () => { observer.disconnect(); x.stop(); };
  }, [imageItems, x]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    function handleWheel(event: WheelEvent) {
      if (event.ctrlKey || dragConstraint === 0 || (event.target instanceof Element && event.target.closest('dialog'))) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (!delta) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? (containerRef.current?.clientWidth || 320) : 1;
      event.preventDefault();
      x.stop();
      x.set(Math.max(dragConstraint, Math.min(0, x.get() - delta * unit)));
    }
    section.addEventListener('wheel', handleWheel, { passive: false });
    return () => section.removeEventListener('wheel', handleWheel);
  }, [dragConstraint, x]);

  function moveTo(position: number) {
    animate(x, Math.max(dragConstraint, Math.min(0, position)), { duration: reducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] });
  }

  function moveRail(direction: number) {
    moveTo(x.get() + direction * (containerRef.current?.clientWidth || 320) * 0.7);
  }

  function handleRailKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveRail(event.key === 'ArrowLeft' ? 1 : -1);
    }
  }

  const selectedItem = selectedIndex === null ? null : imageItems[selectedIndex];

  return (
    <section ref={sectionRef} className={styles.gallery} aria-labelledby="gallery-title" data-lenis-prevent-wheel>
      <div className={styles.heading}>
        <h1 id="gallery-title" className="scroll-kinetic-reveal">{title}</h1>
      </div>

      <div id="gallery-rail" ref={containerRef} className={styles.viewport} role="region" aria-label="Photo gallery" tabIndex={0} onKeyDown={handleRailKey}>
        <motion.div
          ref={gridRef}
          className={styles.grid}
          style={{ x, touchAction: 'pan-y' }}
          drag="x"
          dragConstraints={{ left: dragConstraint, right: 0 }}
          dragElastic={reducedMotion ? 0 : 0.04}
          dragMomentum={!reducedMotion}
          onPointerDownCapture={() => { dragging.current = false; }}
          onDragStart={() => { dragging.current = true; }}
        >
          {imageItems.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              className={cn(styles.tile, item.span)}
              initial={false}
              whileHover={reducedMotion ? undefined : { scale: 1.02 }}
              aria-label={'View ' + item.title}
              onClick={(event) => { if (!dragging.current || event.detail === 0) setSelectedIndex(index); }}
              onFocus={(event) => {
                const tile = event.currentTarget;
                const width = containerRef.current?.clientWidth || 0;
                if (tile.offsetLeft + x.get() < 0) moveTo(-tile.offsetLeft);
                else if (tile.offsetLeft + tile.offsetWidth + x.get() > width) moveTo(width - tile.offsetLeft - tile.offsetWidth);
              }}
            >
              <ArchivePhoto src={item.url} alt={item.title} sizes="(max-width: 767px) 80vw, 560px" draggable={false} className={styles.tileImage} priority={index === 0} />
              <span className={styles.caption}><span className={styles.tileTitle}>{item.title}</span><span className={styles.tileDescription}>{item.desc}</span></span>
            </motion.button>
          ))}
        </motion.div>
      </div>
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <ImageModal item={selectedItem} index={selectedIndex} count={imageItems.length} onClose={() => setSelectedIndex(null)} onNavigate={(direction) => setSelectedIndex((index) => index === null ? null : (index + direction + imageItems.length) % imageItems.length)} />
        )}
      </AnimatePresence>
    </section>
  );
}
