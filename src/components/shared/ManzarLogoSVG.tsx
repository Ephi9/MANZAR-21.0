import React from 'react';

export function ManzarLogoSVG({ className = 'w-full max-w-4xl h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MANZAR 21.0"
    >
      <defs>
        <linearGradient id="manzarGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#F5F5F5" />
          <stop offset="70%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#A5B4FC" />
        </linearGradient>

        <linearGradient id="editionGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>

        <filter id="stencilGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* M */}
      <g fill="url(#manzarGoldGrad)">
        {/* Left vertical / diagonal cut of M */}
        <polygon points="40,160 40,20 62,20 62,160" />
        {/* Diagonal peak left with stencil gap */}
        <polygon points="72,20 110,115 125,115 87,20" />
        {/* Diagonal peak right */}
        <polygon points="127,115 142,115 180,20 165,20" />
        {/* Right vertical of M */}
        <polygon points="190,20 212,20 212,160 190,160" />
      </g>

      {/* A */}
      <g fill="url(#manzarGoldGrad)">
        {/* Left leg with stencil diagonal slit */}
        <polygon points="255,160 278,160 310,65 295,65" />
        <polygon points="298,55 315,20 332,20 320,55" />
        {/* Right leg */}
        <polygon points="325,65 340,65 372,160 350,160 341,130 305,130 299,145 277,145" />
        {/* Stencil crossbar */}
        <rect x="307" y="102" width="30" height="15" />
      </g>

      {/* N */}
      <g fill="url(#manzarGoldGrad)">
        {/* Left vertical */}
        <polygon points="400,160 400,20 422,20 422,160" />
        {/* Diagonal with stencil cut */}
        <polygon points="425,25 478,150 493,150 440,25" />
        {/* Right vertical */}
        <polygon points="475,20 497,20 497,160 475,160" />
      </g>

      {/* Z */}
      <g fill="url(#manzarGoldGrad)">
        {/* Top bar */}
        <polygon points="525,20 595,20 595,42 542,42 530,42" />
        {/* Diagonal with stencil slash */}
        <polygon points="575,35 525,142 545,142 595,35" />
        {/* Bottom bar */}
        <polygon points="525,138 525,160 595,160 595,138" />
      </g>

      {/* A (second) */}
      <g fill="url(#manzarGoldGrad)">
        <polygon points="625,160 648,160 680,65 665,65" />
        <polygon points="668,55 685,20 702,20 690,55" />
        <polygon points="695,65 710,65 742,160 720,160 711,130 675,130 669,145 647,145" />
        <rect x="677" y="102" width="30" height="15" />
      </g>

      {/* R */}
      <g fill="url(#manzarGoldGrad)">
        {/* Left vertical */}
        <polygon points="770,160 770,20 792,20 792,160" />
        {/* Upper loop with stencil gap */}
        <path d="M795,20 H835 C855,20 868,32 868,52 C868,72 855,84 835,84 H795 V65 H833 C844,65 848,60 848,52 C848,44 844,39 833,39 H795 Z" />
        {/* Diagonal leg with stencil detached gap */}
        <polygon points="830,92 848,92 878,160 854,160" />
      </g>

      {/* 21.0 in Edition Gold Stencil */}
      <g fill="url(#editionGoldGrad)">
        {/* 2 */}
        <path d="M900,45 C900,30 912,20 928,20 C944,20 955,30 955,45 C955,62 940,78 925,92 L900,115 V125 H955 V110 H925 L942,94 C958,78 972,62 972,45 C972,20 952,5 928,5 C904,5 885,20 885,45 Z" />
        <rect x="900" y="135" width="55" height="15" />

        {/* 1 */}
        <polygon points="985,35 1005,20 1020,20 1020,150 998,150 998,45 985,55" />
        <rect x="982" y="155" width="48" height="10" />

        {/* . */}
        <circle cx="1045" cy="148" r="8" />

        {/* 0 with stencil cuts */}
        <path d="M1070,45 C1070,20 1085,5 1105,5 C1125,5 1140,20 1140,45 V75 H1120 V45 C1120,32 1114,25 1105,25 C1096,25 1090,32 1090,45 V75 H1070 Z" />
        <path d="M1070,95 V125 C1070,150 1085,165 1105,165 C1125,165 1140,150 1140,125 V95 H1120 V125 C1120,138 1114,145 1105,145 C1096,145 1090,138 1090,125 V95 Z" />
      </g>
    </svg>
  );
}
