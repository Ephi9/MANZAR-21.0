import dynamic from 'next/dynamic';
import React from 'react';

const LoadingFallback = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-black/10 z-50 pointer-events-none">
    <div className="text-center">
      <div className="text-xl font-light text-white tracking-widest animate-pulse">
        Loading 3D Experience...
      </div>
    </div>
  </div>
);

export const DynamicHeroScene = dynamic(
  () => import('./HeroScene'),
  { 
    ssr: false,
    loading: () => <LoadingFallback />
  }
);

export const DynamicParticleField = dynamic(
  () => import('./ParticleField'),
  { 
    ssr: false
  }
);

export const DynamicGlobalCanvas = dynamic(
  () => import('./GlobalCanvas'),
  { 
    ssr: false
  }
);
