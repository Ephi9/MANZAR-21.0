'use client';

import * as React from 'react';

export function CustomCursor() {
  const dotRef = React.useRef<HTMLDivElement>(null);
  const ringRef = React.useRef<HTMLDivElement>(null);
  const textRef = React.useRef<HTMLDivElement>(null);

  const requestRef = React.useRef<number>(null);

  const mouse = React.useRef({ x: -100, y: -100 });
  const dotPos = React.useRef({ x: -100, y: -100 });
  const ringPos = React.useRef({ x: -100, y: -100 });

  const [isHovering, setIsHovering] = React.useState(false);
  const [cursorText, setCursorText] = React.useState('');
  const [isTouchDevice, setIsTouchDevice] = React.useState(true);

  React.useEffect(() => {
    setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);

    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]');
      if (cursorTarget) {
        setIsHovering(true);
        setCursorText(cursorTarget.getAttribute('data-cursor') || '');
      } else {
        const isClickable = !!target.closest('a, button, [role="button"], input, select, textarea');
        setIsHovering(isClickable);
        setCursorText('');
      }
    };

    const onMouseLeave = () => {
      setIsHovering(false);
      setCursorText('');
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  React.useEffect(() => {
    if (isTouchDevice) return;

    const render = () => {
      // Direct 1:1 for dot
      dotPos.current.x = mouse.current.x;
      dotPos.current.y = mouse.current.y;

      // Lerp for ring and text badge
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = cursorText ? '0' : '1';
      }

      if (ringRef.current) {
        const ringScale = isHovering && !cursorText ? 'scale(1.6)' : isHovering && cursorText ? 'scale(0.8)' : 'scale(1)';
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) ${ringScale}`;
        ringRef.current.style.opacity = cursorText ? '0' : isHovering ? '0.9' : '0.45';
      }

      if (textRef.current) {
        const textScale = isHovering && cursorText ? 'scale(1)' : 'scale(0.65)';
        textRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) ${textScale}`;
      }

      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isHovering, cursorText, isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media (pointer: fine) {
          body {
            cursor: none;
          }
          a, button, [role="button"], input, select, textarea {
            cursor: none;
          }
        }
      `,
        }}
      />

      {/* 1. Precision Cursor Center Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-amber-400 rounded-full pointer-events-none z-[100] shadow-[0_0_10px_rgba(245,158,11,0.8)] transition-opacity duration-200"
      />

      {/* 2. Lerping Cursor Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-amber-400/60 rounded-full pointer-events-none z-[99] transition-[border-color,opacity,transform] duration-200 ease-out"
      />

      {/* 3. Zoomed-In Frosted Glass Pill with Blurred Background (Prevents Overlapping) */}
      <div
        ref={textRef}
        className="fixed top-0 left-0 pointer-events-none z-[102] text-xs font-mono font-black uppercase tracking-wider text-amber-300 bg-black/95 backdrop-blur-2xl border border-amber-400/60 px-4 py-2 rounded-full shadow-[0_0_30px_rgba(245,158,11,0.35),0_12px_40px_rgba(0,0,0,0.95)] whitespace-nowrap transition-[opacity,transform] duration-200 ease-out flex items-center justify-center gap-2"
        style={{
          opacity: isHovering && cursorText ? 1 : 0,
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0" />
        <span>{cursorText}</span>
      </div>
    </>
  );
}
