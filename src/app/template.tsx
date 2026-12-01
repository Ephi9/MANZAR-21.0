'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Animate content only: layout transforms would also move fixed navigation.
    const content = container.current?.querySelector('[data-route-content], main');
    const animation = content?.animate([{ opacity: 0.72 }, { opacity: 1 }], {
      duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    });
    return () => animation?.cancel();
  }, [pathname]);
  return <div ref={container} className="w-full min-h-full flex flex-col flex-1">{children}</div>;
}
