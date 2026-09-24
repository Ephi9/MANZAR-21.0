'use client';

import * as React from 'react';

export function CustomCursor() {
  const dotRef = React.useRef<HTMLDivElement>(null);
  const ringRef = React.useRef<HTMLDivElement>(null);
  const textRef = React.useRef<HTMLDivElement>(null);
  const textSpanRef = React.useRef<HTMLSpanElement>(null);

  const requestRef = React.useRef<number | null>(null);

  // Position & movement tracking (kept in refs for zero React re-renders)
  const mouse = React.useRef({ x: -100, y: -100 });
  const dotPos = React.useRef({ x: -100, y: -100 });
  const ringPos = React.useRef({ x: -100, y: -100 });

  // State refs for animation loop
  const isHoveringRef = React.useRef(false);
  const cursorTextRef = React.useRef('');
  const isOverInputRef = React.useRef(false);
  const isVisibleRef = React.useRef(false);
  const isEnabledRef = React.useRef(false);

  // Mount flag to render DOM elements once client determines pointer capability
  const [enabled, setEnabled] = React.useState(false);

  React.useEffect(() => {
    // Check if the primary input device is a fine pointer (mouse, trackpad)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isTouchOnly = window.matchMedia('(pointer: coarse)').matches && !hasFinePointer;

    if (isTouchOnly) {
      setEnabled(false);
      isEnabledRef.current = false;
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    // Enable custom cursor for fine pointer
    setEnabled(true);
    isEnabledRef.current = true;
    document.documentElement.classList.add('has-custom-cursor');

    const onPointerMove = (e: PointerEvent) => {
      // If it's a touch gesture on hybrid touch-screen laptops, ignore & hide custom cursor
      if (e.pointerType === 'touch') {
        isVisibleRef.current = false;
        document.documentElement.classList.remove('has-custom-cursor');
        return;
      }

      if (!isEnabledRef.current) {
        isEnabledRef.current = true;
        document.documentElement.classList.add('has-custom-cursor');
      }

      // Initial placement without offscreen flying animation
      if (ringPos.current.x < 0) {
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
        dotPos.current.x = e.clientX;
        dotPos.current.y = e.clientY;
      }

      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      isVisibleRef.current = true;
    };

    const updateHoverTarget = (target: HTMLElement | null) => {
      if (!target) return;

      // Check if hovering over native form input / textarea / editable
      const isInput = !!target.closest('input, textarea, select, [contenteditable="true"]');
      isOverInputRef.current = isInput;

      if (isInput) {
        isHoveringRef.current = false;
        cursorTextRef.current = '';
        return;
      }

      // Check for custom cursor badge text
      const cursorTarget = target.closest('[data-cursor]');
      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor') || '';
        if (text) {
          isHoveringRef.current = true;
          cursorTextRef.current = text;
          if (textSpanRef.current) {
            textSpanRef.current.textContent = text;
          }
        } else {
          cursorTextRef.current = '';
          const isClickable = !!target.closest('a, button, [role="button"], summary, label');
          isHoveringRef.current = isClickable;
        }
      } else {
        const isClickable = !!target.closest('a, button, [role="button"], summary, label');
        isHoveringRef.current = isClickable;
        cursorTextRef.current = '';
      }
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      updateHoverTarget(e.target as HTMLElement | null);
    };

    let scrollRafId: number | null = null;
    const onScrollOrWheel = () => {
      if (!isVisibleRef.current || scrollRafId !== null) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = null;
        if (!isVisibleRef.current) return;
        const el = document.elementFromPoint(mouse.current.x, mouse.current.y) as HTMLElement | null;
        updateHoverTarget(el);
      });
    };

    const onDocumentMouseLeave = () => {
      isVisibleRef.current = false;
      isHoveringRef.current = false;
      cursorTextRef.current = '';
    };

    const onDocumentMouseEnter = (e: MouseEvent) => {
      isVisibleRef.current = true;
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (ringPos.current.x < 0) {
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
      }
    };

    const onTouchStart = () => {
      // Touch detected: hide custom cursor immediately
      isVisibleRef.current = false;
      document.documentElement.classList.remove('has-custom-cursor');
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerover', onPointerOver, { passive: true });
    window.addEventListener('scroll', onScrollOrWheel, { passive: true });
    window.addEventListener('wheel', onScrollOrWheel, { passive: true });
    document.addEventListener('mouseleave', onDocumentMouseLeave);
    document.addEventListener('mouseenter', onDocumentMouseEnter);
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    // Continuous 60/120fps Animation Loop with direct DOM updates (Zero React Re-renders)
    const render = () => {
      const isVisible = isVisibleRef.current && !isOverInputRef.current && isEnabledRef.current;
      const isHovering = isHoveringRef.current;
      const cursorText = cursorTextRef.current;

      // Direct 1:1 for center dot
      dotPos.current.x = mouse.current.x;
      dotPos.current.y = mouse.current.y;

      // Smooth lerp (0.16) for trailing ring and badge
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.16;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = isVisible && !cursorText ? '1' : '0';
      }

      if (ringRef.current) {
        const ringScale = isHovering && !cursorText ? 'scale(1.5)' : cursorText ? 'scale(0.8)' : 'scale(1)';
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) ${ringScale}`;
        ringRef.current.style.opacity = isVisible && !cursorText ? (isHovering ? '0.9' : '0.45') : '0';
      }

      if (textRef.current) {
        textRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) ${cursorText ? 'scale(1)' : 'scale(0.7)'}`;
        textRef.current.style.opacity = isVisible && cursorText ? '1' : '0';
      }

      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('scroll', onScrollOrWheel);
      window.removeEventListener('wheel', onScrollOrWheel);
      document.removeEventListener('mouseleave', onDocumentMouseLeave);
      document.removeEventListener('mouseenter', onDocumentMouseEnter);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        html.has-custom-cursor,
        html.has-custom-cursor body,
        html.has-custom-cursor * {
          cursor: none !important;
        }
        html.has-custom-cursor input,
        html.has-custom-cursor textarea,
        html.has-custom-cursor select,
        html.has-custom-cursor [contenteditable="true"] {
          cursor: auto !important;
        }
      `,
        }}
      />

      {/* 1. Precision Center Dot - Highest z-index */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-amber-400 rounded-full pointer-events-none z-[999999] shadow-[0_0_10px_rgba(245,158,11,0.85)] transition-opacity duration-150 will-change-transform opacity-0"
      />

      {/* 2. Lerping Cursor Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-amber-400/70 rounded-full pointer-events-none z-[999998] transition-[border-color,opacity] duration-150 ease-out will-change-transform opacity-0"
      />

      {/* 3. Text Badge with Glow */}
      <div
        ref={textRef}
        className="fixed top-0 left-0 pointer-events-none z-[999999] text-xs font-mono font-black uppercase tracking-wider text-amber-300 bg-black/95 backdrop-blur-2xl border border-amber-400/60 px-4 py-2 rounded-full shadow-[0_0_30px_rgba(245,158,11,0.35),0_12px_40px_rgba(0,0,0,0.95)] whitespace-nowrap transition-[opacity] duration-150 ease-out flex items-center justify-center gap-2 will-change-transform opacity-0"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0" />
        <span ref={textSpanRef} />
      </div>
    </>
  );
}
