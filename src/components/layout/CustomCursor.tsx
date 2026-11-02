'use client';

import * as React from 'react';

/**
 * Apple MacBook (macOS) Style Cursor with Extreme Smoothness
 *
 * Features:
 * - Pixel-perfect Apple macOS arrow and pointing hand SVG vectors with crisp outline & soft shadow
 * - Frame-rate independent exponential physics (supports 60Hz, 120Hz ProMotion, 144Hz+)
 * - Inertial trackpad dampening for silky-smooth motion
 * - Dynamic banking tilt on quick mouse sweeps (±8°)
 * - Tactile spring compression on click / mouse down (scale 0.90)
 * - Seamless pointer hand transition on interactive elements (links, buttons)
 * - Restores native I-beam cursor on text inputs and textareas
 * - Automatic detection and clean suppression on touch/mobile devices
 */

function MacOSArrow() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="overflow-visible select-none pointer-events-none"
    >
      <defs>
        <filter id="mac-arrow-shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0.5" dy="1.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.45" />
        </filter>
      </defs>
      <g filter="url(#mac-arrow-shadow)">
        <path
          d="M2.5 1.5L2.5 19.5L7.2 14.8L11 23.2L14.4 21.6L10.6 13.3L17.8 13.3Z"
          fill="#000000"
          stroke="#ffffff"
          strokeWidth="1.35"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function MacOSPointerHand() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="overflow-visible select-none pointer-events-none"
    >
      <defs>
        <filter id="mac-hand-shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0.5" dy="1.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.45" />
        </filter>
      </defs>
      <g filter="url(#mac-hand-shadow)">
        <path
          d="M8.5 2.5 C7.4 2.5 6.6 3.3 6.6 4.4 L6.6 12.2 C6.1 11.7 5.3 11.2 4.4 11.2 C3.3 11.2 2.5 12.1 2.5 13.2 C2.5 13.9 2.9 14.5 3.5 15.0 L7.8 19.8 C8.8 21.0 10.3 21.7 11.8 21.7 L15.8 21.7 C18.0 21.7 19.8 19.9 19.8 17.7 L19.8 12.2 C19.8 11.1 18.9 10.2 17.8 10.2 C17.5 10.2 17.2 10.3 17.0 10.4 C16.7 9.4 15.8 8.7 14.7 8.7 C14.4 8.7 14.1 8.8 13.8 8.9 C13.5 7.9 12.6 7.2 11.5 7.2 C11.2 7.2 11.0 7.3 10.7 7.4 L10.7 4.4 C10.7 3.3 9.9 2.5 8.8 2.5 Z"
          fill="#ffffff"
          stroke="#000000"
          strokeWidth="1.3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M10.7 11.5 L10.7 15.5" stroke="#000000" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M13.8 12.8 L13.8 16.2" stroke="#000000" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M17.0 13.8 L17.0 16.8" stroke="#000000" strokeWidth="1.1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function CustomCursor() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const arrowWrapperRef = React.useRef<HTMLDivElement>(null);
  const handWrapperRef = React.useRef<HTMLDivElement>(null);
  const badgeRef = React.useRef<HTMLDivElement>(null);
  const badgeTextRef = React.useRef<HTMLSpanElement>(null);

  const requestRef = React.useRef<number | null>(null);

  // Position & physics tracking (kept in refs for 0 React re-renders)
  const mouse = React.useRef({ x: -100, y: -100 });
  const currentPos = React.useRef({ x: -100, y: -100 });
  const currentTilt = React.useRef(0);
  const currentScale = React.useRef(1);
  const lastTimeRef = React.useRef(0);

  // Interaction state refs
  const isHoveringRef = React.useRef(false);
  const isMouseDownRef = React.useRef(false);
  const isOverInputRef = React.useRef(false);
  const isVisibleRef = React.useRef(false);
  const isEnabledRef = React.useRef(false);
  const badgeContentRef = React.useRef('');

  const [enabled, setEnabled] = React.useState(false);

  React.useEffect(() => {
    // Only enable on devices with fine pointer (mouse, trackpad)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isTouchOnly = window.matchMedia('(pointer: coarse)').matches && !hasFinePointer;

    if (isTouchOnly) {
      setEnabled(false);
      isEnabledRef.current = false;
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    setEnabled(true);
    isEnabledRef.current = true;
    document.documentElement.classList.add('has-custom-cursor');

    const ensureAnimationRunning = () => {
      if (!requestRef.current && isVisibleRef.current && !document.hidden) {
        lastTimeRef.current = 0;
        requestRef.current = requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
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
      if (currentPos.current.x < 0) {
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
      }

      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      isVisibleRef.current = true;
      ensureAnimationRunning();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      isMouseDownRef.current = true;
      // Instant snap on click to eliminate perception of lag
      currentPos.current.x = e.clientX;
      currentPos.current.y = e.clientY;
      ensureAnimationRunning();
    };

    const onPointerUp = () => {
      isMouseDownRef.current = false;
      ensureAnimationRunning();
    };

    const updateHoverTarget = (target: HTMLElement | null) => {
      if (!target) return;

      // Native text input / textarea / editable fields
      const isInput = !!target.closest('input, textarea, select, [contenteditable="true"]');
      isOverInputRef.current = isInput;

      if (isInput) {
        isHoveringRef.current = false;
        badgeContentRef.current = '';
        return;
      }

      // Interactive clickable elements (links, buttons, switches, tabs)
      const isClickable = !!target.closest(
        'a, button, [role="button"], summary, label, [role="tab"], [role="menuitem"], [role="switch"], [data-cursor], .cursor-pointer'
      );
      isHoveringRef.current = isClickable;

      // Optional data-cursor tag
      const cursorTarget = target.closest('[data-cursor]');
      const badgeText = cursorTarget?.getAttribute('data-cursor') || '';
      badgeContentRef.current = badgeText;
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      updateHoverTarget(e.target as HTMLElement | null);
      ensureAnimationRunning();
    };

    let scrollThrottleTimeout: number | null = null;
    const onScrollOrWheel = () => {
      if (!isVisibleRef.current) return;
      ensureAnimationRunning();
      if (scrollThrottleTimeout !== null) return;
      scrollThrottleTimeout = window.setTimeout(() => {
        scrollThrottleTimeout = null;
        if (!isVisibleRef.current) return;
        const el = document.elementFromPoint(mouse.current.x, mouse.current.y) as HTMLElement | null;
        updateHoverTarget(el);
      }, 150);
    };

    const onDocumentMouseLeave = () => {
      isVisibleRef.current = false;
      isHoveringRef.current = false;
      isMouseDownRef.current = false;
      badgeContentRef.current = '';
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
        requestRef.current = null;
      }
    };

    const onDocumentMouseEnter = (e: MouseEvent) => {
      isVisibleRef.current = true;
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (currentPos.current.x < 0) {
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
      }
      ensureAnimationRunning();
    };

    const onTouchStart = () => {
      isVisibleRef.current = false;
      document.documentElement.classList.remove('has-custom-cursor');
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
        requestRef.current = null;
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (requestRef.current) {
          cancelAnimationFrame(requestRef.current);
          requestRef.current = null;
        }
      } else if (isVisibleRef.current) {
        ensureAnimationRunning();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointerover', onPointerOver, { passive: true });
    window.addEventListener('scroll', onScrollOrWheel, { passive: true });
    window.addEventListener('wheel', onScrollOrWheel, { passive: true });
    document.addEventListener('mouseleave', onDocumentMouseLeave);
    document.addEventListener('mouseenter', onDocumentMouseEnter);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    // Extreme Smoothness Animation Loop (Frame-rate independent exponential physics)
    const render = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time;
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = time;

      const targetX = mouse.current.x;
      const targetY = mouse.current.y;

      // Frame-rate independent exponential dampening (MacBook trackpad physics)
      // At 60Hz: ~0.37 lerp factor; at 120Hz ProMotion: ~0.21 lerp factor
      const lambda = 55;
      const lerpFactor = 1 - Math.exp(-lambda * dt);

      currentPos.current.x += (targetX - currentPos.current.x) * lerpFactor;
      currentPos.current.y += (targetY - currentPos.current.y) * lerpFactor;

      // Velocity-based micro banking tilt (gentle ±8° banking during rapid cursor swipes)
      const dx = targetX - currentPos.current.x;
      const dy = targetY - currentPos.current.y;
      const targetTilt = isHoveringRef.current ? 0 : Math.max(-8, Math.min(8, dx * 0.18));
      currentTilt.current += (targetTilt - currentTilt.current) * 0.22;

      // Tactile scale feedback: Normal 1.0, Hover 1.06, Click/Active 0.90
      const targetScale = isMouseDownRef.current ? 0.90 : isHoveringRef.current ? 1.06 : 1.0;
      currentScale.current += (targetScale - currentScale.current) * 0.28;

      const dTilt = targetTilt - currentTilt.current;
      const dScale = targetScale - currentScale.current;

      const isSettled =
        Math.abs(dx) < 0.1 &&
        Math.abs(dy) < 0.1 &&
        Math.abs(dTilt) < 0.05 &&
        Math.abs(dScale) < 0.01;

      if (isSettled) {
        currentPos.current.x = targetX;
        currentPos.current.y = targetY;
        currentTilt.current = targetTilt;
        currentScale.current = targetScale;
      }

      // Apply transform directly to container element
      if (containerRef.current) {
        containerRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) rotate(${currentTilt.current}deg) scale(${currentScale.current})`;
        const shouldBeVisible = isVisibleRef.current && !isOverInputRef.current && isEnabledRef.current;
        containerRef.current.style.opacity = shouldBeVisible ? '1' : '0';
      }

      // Smooth cross-fade between Arrow and Pointer Hand
      const isPointer = isHoveringRef.current;
      if (arrowWrapperRef.current) {
        arrowWrapperRef.current.style.opacity = isPointer ? '0' : '1';
        arrowWrapperRef.current.style.transform = isPointer ? 'scale(0.85)' : 'scale(1)';
      }
      if (handWrapperRef.current) {
        handWrapperRef.current.style.opacity = isPointer ? '1' : '0';
        handWrapperRef.current.style.transform = isPointer ? 'scale(1)' : 'scale(0.85)';
      }

      // Sleek macOS-style tooltip pill for data-cursor if present
      if (badgeRef.current) {
        const text = badgeContentRef.current;
        badgeRef.current.style.opacity = text ? '1' : '0';
        if (text && badgeTextRef.current) {
          badgeTextRef.current.textContent = text;
        }
      }

      if (isSettled || !isVisibleRef.current || (typeof document !== 'undefined' && document.hidden)) {
        requestRef.current = null;
        lastTimeRef.current = 0;
      } else {
        requestRef.current = requestAnimationFrame(render);
      }
    };

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (scrollThrottleTimeout) clearTimeout(scrollThrottleTimeout);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('scroll', onScrollOrWheel);
      window.removeEventListener('wheel', onScrollOrWheel);
      document.removeEventListener('mouseleave', onDocumentMouseLeave);
      document.removeEventListener('mouseenter', onDocumentMouseEnter);
      document.removeEventListener('visibilitychange', onVisibility);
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
        html.has-custom-cursor a,
        html.has-custom-cursor button,
        html.has-custom-cursor [role="button"],
        html.has-custom-cursor [role="tab"],
        html.has-custom-cursor .cursor-pointer {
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

      {/* Apple MacBook Cursor Root Container */}
      <div
        ref={containerRef}
        className="fixed top-0 left-0 pointer-events-none z-[999999] will-change-transform opacity-0 select-none"
        style={{ transformOrigin: '0px 0px' }}
      >
        {/* State 1: macOS Arrow (Tip aligned precisely at container 0,0) */}
        <div
          ref={arrowWrapperRef}
          className="absolute top-0 left-0 transition-[opacity,transform] duration-150 ease-out will-change-transform"
          style={{ transform: 'translate(-2.5px, -1.5px)' }}
        >
          <MacOSArrow />
        </div>

        {/* State 2: macOS Pointer Hand (Index finger tip aligned precisely at container 0,0) */}
        <div
          ref={handWrapperRef}
          className="absolute top-0 left-0 transition-[opacity,transform] duration-150 ease-out will-change-transform opacity-0"
          style={{ transform: 'translate(-8.5px, -2.5px)' }}
        >
          <MacOSPointerHand />
        </div>

        {/* Optional macOS Frosted Badge Tag */}
        <div
          ref={badgeRef}
          className="absolute left-6 top-3 pointer-events-none text-[11px] font-sans font-medium text-white/95 bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15 shadow-[0_4px_16px_rgba(0,0,0,0.5)] whitespace-nowrap transition-opacity duration-150 ease-out opacity-0"
        >
          <span ref={badgeTextRef} />
        </div>
      </div>
    </>
  );
}
