'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface WireframePerformerProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

export function WireframePerformer({ springX, springY }: WireframePerformerProps) {
  // 3D Parallax Tilt based on cursor
  const rotateY = useTransform(springX, [-60, 60], [-20, 20]);
  const rotateX = useTransform(springY, [-60, 60], [15, -15]);
  const translateX = useTransform(springX, [-60, 60], [15, -15]);

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        x: translateX,
        perspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      animate={{
        y: [8, -10, 8],
        rotateZ: [-2, 4, -2],
      }}
      transition={{
        y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
        rotateZ: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="relative w-36 sm:w-40 md:w-44 lg:w-48 aspect-[1/2] pointer-events-none select-none drop-shadow-[0_0_20px_rgba(236,72,153,0.35)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="performerNeon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#ec4899" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="sparkleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
          </linearGradient>

          <filter id="mjGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Dynamic Rhythm Pulse Rings / Spotlight Cones */}
        <ellipse cx="110" cy="385" rx="70" ry="16" stroke="#8b5cf6" strokeWidth="0.8" strokeDasharray="5 5" opacity="0.4" className="animate-pulse" />
        <ellipse cx="110" cy="385" rx="45" ry="10" stroke="#f59e0b" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.3" />

        {/* Sparkles / Magic Dust around hat & hands */}
        <path d="M70 45 L73 38 L76 45 L83 48 L76 51 L73 58 L70 51 L63 48 Z" fill="url(#sparkleGrad)" opacity="0.7" className="animate-ping" />
        <path d="M165 95 L167 90 L169 95 L174 97 L169 99 L167 104 L165 99 L160 97 Z" fill="url(#sparkleGrad)" opacity="0.6" />
        <path d="M35 180 L37 175 L39 180 L44 182 L39 184 L37 189 L35 184 L30 182 Z" fill="url(#sparkleGrad)" opacity="0.8" />

        {/* ICONIC FEDORA HAT (Tilted) */}
        {/* Crown of Fedora */}
        <path
          d="M75 58 C80 40, 110 32, 130 42 C142 48, 146 56, 140 64"
          stroke="url(#performerNeon)"
          strokeWidth="2.2"
          filter="url(#mjGlow)"
        />
        {/* Crown Crease & Facet Lines */}
        <path d="M85 50 C95 44, 115 42, 125 48" stroke="#f59e0b" strokeWidth="1" opacity="0.7" />
        <path d="M98 44 L96 58" stroke="#f59e0b" strokeWidth="0.8" opacity="0.6" />

        {/* Fedora Brim */}
        <path
          d="M50 72 C70 66, 120 60, 162 70 C168 72, 160 77, 145 76 C115 74, 75 78, 50 72 Z"
          stroke="url(#performerNeon)"
          strokeWidth="2.2"
          fill="#f59e0b"
          fillOpacity="0.08"
          filter="url(#mjGlow)"
        />
        {/* Hat Ribbon */}
        <path d="M74 62 C95 58, 125 58, 139 65" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />

        {/* HEAD & HAIR SILHOUETTE */}
        <path d="M90 74 C82 85, 88 102, 98 106 C105 108, 112 105, 115 95" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
        {/* Characteristic curls */}
        <path d="M85 85 C80 95, 82 110, 86 118" stroke="#8b5cf6" strokeWidth="1" opacity="0.6" />
        <path d="M88 92 C86 102, 90 114, 94 122" stroke="#8b5cf6" strokeWidth="1" opacity="0.6" />

        {/* JACKET & CHEST - Iconic Open Cut Wireframe */}
        {/* Left Shoulder to Hand touching hat */}
        <path d="M98 112 L70 125 L65 95 L75 75" stroke="url(#performerNeon)" strokeWidth="1.8" filter="url(#mjGlow)" />
        {/* Arm Contour Lines */}
        <line x1="68" y1="108" x2="80" y2="102" stroke="#8b5cf6" strokeWidth="0.8" opacity="0.5" />
        <line x1="66" y1="118" x2="76" y2="114" stroke="#8b5cf6" strokeWidth="0.8" opacity="0.5" />

        {/* Right Shoulder & Outstretched Dynamic Arm */}
        <path d="M120 112 L150 128 L175 145 L195 165" stroke="url(#performerNeon)" strokeWidth="1.8" filter="url(#mjGlow)" />
        {/* Signature Armband on Right Bicep */}
        <rect x="156" y="132" width="14" height="6" rx="1" transform="rotate(30 156 132)" stroke="#ffffff" strokeWidth="1.5" fill="#ffffff" fillOpacity="0.3" />
        {/* Magic Sparkle Glove */}
        <path d="M195 165 L202 168 L206 163 L200 158 Z" stroke="#ffffff" strokeWidth="1.6" fill="#ffffff" fillOpacity="0.2" filter="url(#mjGlow)" />
        <circle cx="202" cy="165" r="1.5" fill="#38bdf8" className="animate-ping" />

        {/* JACKET BODY CONTOURS */}
        <path d="M96 120 L82 205 L110 220 L138 205 L124 120 Z" stroke="url(#performerNeon)" strokeWidth="1.5" opacity="0.9" />
        {/* V-neck / Inner Shirt Lines */}
        <path d="M102 120 L110 160 L118 120" stroke="#ffffff" strokeWidth="1.2" opacity="0.7" />
        {/* Jacket Lapels */}
        <path d="M96 120 L108 175 L110 220" stroke="#f59e0b" strokeWidth="1" opacity="0.6" />
        <path d="M124 120 L112 175 L110 220" stroke="#f59e0b" strokeWidth="1" opacity="0.6" />

        {/* BELT with Wireframe Buckle */}
        <rect x="94" y="218" width="32" height="8" rx="2" stroke="#f59e0b" strokeWidth="1.4" fill="#f59e0b" fillOpacity="0.2" />
        <rect x="105" y="219" width="10" height="6" stroke="#ffffff" strokeWidth="1" />

        {/* SLACKS / TROUSERS (Sharp cropped leg silhouette) */}
        {/* Left Leg */}
        <path d="M94 226 L80 340 L96 342 L106 240" stroke="url(#performerNeon)" strokeWidth="1.6" />
        {/* Right Leg (Crossed / dynamic stance) */}
        <path d="M126 226 L140 330 L124 332 L112 240" stroke="url(#performerNeon)" strokeWidth="1.6" />
        {/* Trousers Pleat / Crease Lines */}
        <line x1="88" y1="235" x2="88" y2="338" stroke="#8b5cf6" strokeWidth="0.8" opacity="0.5" />
        <line x1="131" y1="235" x2="132" y2="328" stroke="#8b5cf6" strokeWidth="0.8" opacity="0.5" />

        {/* SIGNATURE WHITE SOCKS & LOAFERS */}
        {/* Left Sock & Loafer */}
        <rect x="79" y="341" width="18" height="12" stroke="#ffffff" strokeWidth="1.4" fill="#ffffff" fillOpacity="0.25" />
        <path d="M78 353 L70 372 L96 372 L98 353 Z" stroke="url(#performerNeon)" strokeWidth="1.6" fill="#1e1b4b" fillOpacity="0.3" />

        {/* Right Toe-Stand Stance Loafer */}
        <rect x="123" y="331" width="18" height="12" stroke="#ffffff" strokeWidth="1.4" fill="#ffffff" fillOpacity="0.25" />
        <path d="M123 343 L134 378 L146 370 L141 343 Z" stroke="url(#performerNeon)" strokeWidth="1.6" fill="#1e1b4b" fillOpacity="0.3" />
      </svg>
    </motion.div>
  );
}
