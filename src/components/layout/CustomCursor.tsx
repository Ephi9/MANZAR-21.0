'use client';

import * as React from 'react';

export function CustomCursor() {
  const dotRef = React.useRef<HTMLDivElement>(null);
  const ringRef = React.useRef<HTMLDivElement>(null);
  const textRef = React.useRef<HTMLDivElement>(null);

  const requestRef = React.useRef<number>(null);
  
  const mouse = React.useRef({ x: 0, y: 0 });
  const dotPos = React.useRef({ x: 0, y: 0 });
  const ringPos = React.useRef({ x: 0, y: 0 });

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
      const cursorTarget = target.closest('[data-cursor]');
      if (cursorTarget) {
        setIsHovering(true);
        setCursorText(cursorTarget.getAttribute('data-cursor') || '');
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  React.useEffect(() => {
    if (isTouchDevice) return;

    const render = () => {
      // Direct 1:1 for dot
      dotPos.current.x = mouse.current.x;
      dotPos.current.y = mouse.current.y;

      // Lerp for ring
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.15;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.15;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) ${isHovering ? 'scale(1.5)' : 'scale(1)'}`;
      }

      if (textRef.current) {
        textRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isHovering, isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @media (pointer: fine) {
          body {
            cursor: none;
          }
          a, button, [role="button"], input, select, textarea {
            cursor: none;
          }
        }
      `}} />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-white/50 rounded-full pointer-events-none z-[99] mix-blend-difference transition-transform duration-300 ease-out"
      />
      <div
        ref={textRef}
        className="fixed top-0 left-0 pointer-events-none z-[101] text-[10px] font-bold uppercase tracking-wider text-white mix-blend-difference transition-opacity duration-200 whitespace-nowrap"
        style={{ opacity: isHovering && cursorText ? 1 : 0 }}
      >
        {cursorText}
      </div>
    </>
  );
}
