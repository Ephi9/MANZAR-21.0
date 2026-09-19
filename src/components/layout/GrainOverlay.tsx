'use client';

import * as React from 'react';
import { useReducedMotion } from 'framer-motion';

// A basic theme context mock - adjust as needed based on actual implementation
const ThemeContext = React.createContext({ grainEnabled: true });

export function GrainOverlay() {
  const { grainEnabled } = React.useContext(ThemeContext);
  const prefersReducedMotion = useReducedMotion();

  if (!grainEnabled || prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.04]">
      <div
        className="absolute inset-[-200%] h-[400%] w-[400%] bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] bg-repeat"
        style={{
          animation: 'grain 8s steps(10) infinite',
        }}
      />
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes grain {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -10%); }
          20% { transform: translate(-15%, 5%); }
          30% { transform: translate(7%, -25%); }
          40% { transform: translate(-5%, 25%); }
          50% { transform: translate(-15%, 10%); }
          60% { transform: translate(15%, 0%); }
          70% { transform: translate(0%, 15%); }
          80% { transform: translate(3%, 35%); }
          90% { transform: translate(-10%, 10%); }
        }
      `}} />
    </div>
  );
}
