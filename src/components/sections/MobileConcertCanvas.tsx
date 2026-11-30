'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface ConfettiFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  aspect: number;
  spin: number;
  spinSpeed: number;
  tumble: number;
  tumbleSpeed: number;
  swayPhase: number;
  tint: 'blue' | 'cyan' | 'violet' | 'magenta' | 'gold' | 'white';
}

interface StageLamp {
  xFrac: number;
  yFrac: number;
  phase: number;
  beamAngle: number;
  palette: [number, number, number][];
}

// Stage truss / fixture lights positioned right behind the upper crowd horizon
const STAGE_LAMPS: StageLamp[] = [
  {
    xFrac: 0.145,
    yFrac: 0.775,
    phase: 0.2,
    beamAngle: -0.34,
    palette: [
      [56, 189, 248],  // electric cyan
      [139, 92, 246],  // vibrant violet
      [244, 63, 94],   // neon rose
    ],
  },
  {
    xFrac: 0.215,
    yFrac: 0.77,
    phase: 1.5,
    beamAngle: -0.20,
    palette: [
      [168, 85, 247],  // vivid purple
      [56, 189, 248],  // sky cyan
      [251, 146, 60],  // warm amber
    ],
  },
  {
    xFrac: 0.295,
    yFrac: 0.768,
    phase: 2.7,
    beamAngle: -0.05,
    palette: [
      [244, 63, 94],   // magenta-red
      [168, 85, 247],  // violet
      [34, 211, 238],  // cyan
    ],
  },
  {
    xFrac: 0.385,
    yFrac: 0.77,
    phase: 3.9,
    beamAngle: 0.14,
    palette: [
      [52, 211, 153],  // emerald
      [59, 130, 246],  // cobalt
      [244, 63, 94],   // rose
    ],
  },
  {
    xFrac: 0.465,
    yFrac: 0.775,
    phase: 5.1,
    beamAngle: 0.34,
    palette: [
      [96, 165, 250],  // cobalt
      [244, 63, 94],   // crimson
      [168, 85, 247],  // violet
    ],
  },
];

interface PersonProfile {
  x: number;
  y: number;          // head center y fraction
  headR: number;      // head width radius as fraction of viewport width
  headAspect: number; // height / width ratio (~1.12 - 1.22)
  shoulderMult: number; // shoulder half-width multiplier over headR (~2.5 - 3.1)
  tilt: number;       // slight natural head tilt (-0.12..0.12 rad)
  hairFlare: number;  // subtle hair/hoodie fullness (1.0 - 1.18)
  swayOffset: number;
}

// Midground crowd layer standing behind foreground fans, catching stage haze
const BACK_CROWD: PersonProfile[] = [
  { x: 0.04, y: 0.878, headR: 0.030, headAspect: 1.14, shoulderMult: 2.7, tilt: 0.06, hairFlare: 1.05, swayOffset: 0.2 },
  { x: 0.14, y: 0.868, headR: 0.031, headAspect: 1.18, shoulderMult: 2.8, tilt: -0.05, hairFlare: 1.10, swayOffset: 1.1 },
  { x: 0.23, y: 0.876, headR: 0.029, headAspect: 1.12, shoulderMult: 2.6, tilt: 0.04, hairFlare: 1.00, swayOffset: 2.3 },
  { x: 0.33, y: 0.864, headR: 0.032, headAspect: 1.16, shoulderMult: 2.9, tilt: -0.07, hairFlare: 1.12, swayOffset: 0.8 },
  { x: 0.44, y: 0.872, headR: 0.030, headAspect: 1.14, shoulderMult: 2.7, tilt: 0.03, hairFlare: 1.02, swayOffset: 1.9 },
  { x: 0.54, y: 0.862, headR: 0.032, headAspect: 1.17, shoulderMult: 2.8, tilt: -0.04, hairFlare: 1.08, swayOffset: 2.7 },
  { x: 0.64, y: 0.874, headR: 0.029, headAspect: 1.13, shoulderMult: 2.6, tilt: 0.07, hairFlare: 1.00, swayOffset: 0.5 },
  { x: 0.74, y: 0.866, headR: 0.031, headAspect: 1.16, shoulderMult: 2.8, tilt: -0.03, hairFlare: 1.14, swayOffset: 1.5 },
  { x: 0.84, y: 0.876, headR: 0.030, headAspect: 1.14, shoulderMult: 2.7, tilt: 0.05, hairFlare: 1.04, swayOffset: 2.4 },
  { x: 0.94, y: 0.868, headR: 0.031, headAspect: 1.15, shoulderMult: 2.8, tilt: -0.06, hairFlare: 1.08, swayOffset: 3.1 },
];

// Foreground crowd silhouettes with varied heights, shoulder widths & head tilts
const FRONT_CROWD: PersonProfile[] = [
  { x: 0.01, y: 0.916, headR: 0.038, headAspect: 1.15, shoulderMult: 2.9, tilt: 0.05, hairFlare: 1.06, swayOffset: 0.0 },
  { x: 0.11, y: 0.896, headR: 0.041, headAspect: 1.18, shoulderMult: 3.0, tilt: -0.06, hairFlare: 1.14, swayOffset: 0.9 },
  { x: 0.22, y: 0.922, headR: 0.036, headAspect: 1.13, shoulderMult: 2.7, tilt: 0.04, hairFlare: 1.02, swayOffset: 1.7 },
  { x: 0.34, y: 0.890, headR: 0.042, headAspect: 1.17, shoulderMult: 3.1, tilt: -0.04, hairFlare: 1.08, swayOffset: 2.5 },
  { x: 0.47, y: 0.912, headR: 0.038, headAspect: 1.14, shoulderMult: 2.8, tilt: 0.08, hairFlare: 1.12, swayOffset: 0.4 },
  { x: 0.59, y: 0.892, headR: 0.040, headAspect: 1.16, shoulderMult: 3.0, tilt: -0.05, hairFlare: 1.04, swayOffset: 1.3 },
  { x: 0.72, y: 0.905, headR: 0.039, headAspect: 1.15, shoulderMult: 2.9, tilt: -0.07, hairFlare: 1.08, swayOffset: 2.1 },
  { x: 0.84, y: 0.920, headR: 0.037, headAspect: 1.14, shoulderMult: 2.8, tilt: 0.06, hairFlare: 1.03, swayOffset: 2.9 },
  { x: 0.95, y: 0.898, headR: 0.040, headAspect: 1.16, shoulderMult: 3.0, tilt: -0.04, hairFlare: 1.10, swayOffset: 0.7 },
];

function drawPersonShape(
  c: CanvasRenderingContext2D,
  p: PersonProfile,
  width: number,
  height: number,
  offsetY: number,
  tSec: number
) {
  const bob = Math.sin(tSec * 1.9 + p.swayOffset) * 2.0;
  const cx = p.x * width;
  const hy = p.y * height - offsetY + bob;
  const rx = p.headR * width;
  const ry = rx * p.headAspect;
  const sw = rx * p.shoulderMult;
  const localBottom = height - offsetY + 6;

  const neckW = rx * 0.46;
  const neckY = hy + ry * 0.86;
  const shoulderY = hy + ry * 1.55;

  // Natural shoulders + torso extending seamlessly past the bottom edge
  c.beginPath();
  c.moveTo(cx - sw * 1.06, localBottom);
  c.lineTo(cx - sw * 0.96, shoulderY + ry * 0.55);
  c.bezierCurveTo(
    cx - sw * 0.88,
    shoulderY - ry * 0.12,
    cx - neckW * 1.55,
    shoulderY - ry * 0.25,
    cx - neckW,
    neckY
  );
  c.lineTo(cx + neckW, neckY);
  c.bezierCurveTo(
    cx + neckW * 1.55,
    shoulderY - ry * 0.25,
    cx + sw * 0.88,
    shoulderY - ry * 0.12,
    cx + sw * 0.96,
    shoulderY + ry * 0.55
  );
  c.lineTo(cx + sw * 1.06, localBottom);
  c.closePath();
  c.fill();

  // Subtle tilted human head silhouette (cranial contour with natural crown)
  c.save();
  c.translate(cx, hy);
  c.rotate(p.tilt);
  c.beginPath();
  c.ellipse(0, 0, rx * p.hairFlare, ry, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

function drawRaisedHand(
  c: CanvasRenderingContext2D,
  hx: number,
  hy: number,
  scale: number,
  angle: number
) {
  c.save();
  c.translate(hx, hy);
  c.rotate(angle);
  // Palm
  c.beginPath();
  c.ellipse(0, 0, 4.2 * scale, 5.2 * scale, 0, 0, Math.PI * 2);
  c.fill();
  // Relaxed fingers
  const fingers = [
    { x: -3.0, y: -4.2, len: 5.5, rot: -0.28 },
    { x: -1.0, y: -5.2, len: 6.8, rot: -0.08 },
    { x: 1.2, y: -5.0, len: 6.5, rot: 0.08 },
    { x: 3.1, y: -4.0, len: 5.2, rot: 0.25 },
    { x: -4.4, y: -0.5, len: 4.5, rot: -0.75 },
  ];
  for (const f of fingers) {
    c.save();
    c.translate(f.x * scale, f.y * scale);
    c.rotate(f.rot);
    c.beginPath();
    c.roundRect(-1.0 * scale, -f.len * scale, 2.0 * scale, f.len * scale, 1.0 * scale);
    c.fill();
    c.restore();
  }
  c.restore();
}

export function MobileConcertCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(min-width: 768px)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Offscreen silhouette layer buffers for clean optical rim-lighting without internal seams
    const backCrowdCanvas = document.createElement('canvas');
    const backCrowdCtx = backCrowdCanvas.getContext('2d');
    const frontCrowdCanvas = document.createElement('canvas');
    const frontCrowdCtx = frontCrowdCanvas.getContext('2d');

    let width = 0;
    let height = 0;
    let dpr = 1;
    let crowdTop = 0;
    let crowdH = 0;
    let rafId = 0;
    let isInView = true;
    let isTabVisible = !document.hidden;

    const createFlake = (randomY = false): ConfettiFlake => {
      const rand = Math.random();
      const tint: ConfettiFlake['tint'] =
        rand < 0.34
          ? 'blue'
          : rand < 0.58
          ? 'cyan'
          : rand < 0.78
          ? 'violet'
          : rand < 0.89
          ? 'magenta'
          : rand < 0.95
          ? 'white'
          : 'gold';

      return {
        x: 0.04 + Math.random() * 0.92,
        y: randomY ? 0.07 + Math.random() * 0.82 : 0.74 + Math.random() * 0.15,
        vx: (Math.random() - 0.5) * 0.0005,
        vy: -(0.00055 + Math.random() * 0.00085),
        size: 2.8 + Math.random() * 4.2,
        aspect: 0.6 + Math.random() * 0.6,
        spin: Math.random() * Math.PI * 2,
        spinSpeed: (Math.random() - 0.5) * 0.07,
        tumble: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.038 + Math.random() * 0.058,
        swayPhase: Math.random() * Math.PI * 2,
        tint,
      };
    };

    const flakes: ConfettiFlake[] = Array.from({ length: 340 }, () => createFlake(true));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      crowdTop = Math.floor(height * 0.68);
      crowdH = height - crowdTop;
      for (const [c, cCtx] of [
        [backCrowdCanvas, backCrowdCtx],
        [frontCrowdCanvas, frontCrowdCtx],
      ] as const) {
        c.width = Math.round(width * dpr);
        c.height = Math.round(crowdH * dpr);
        cCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resize();

    const drawFrame = (tSec: number, animate: boolean) => {
      if (width === 0 || height === 0) return;
      const safeTSec = Math.max(0, tSec);

      // 1. Deep night sky canvas base
      ctx.fillStyle = '#020207';
      ctx.fillRect(0, 0, width, height);

      // 2. Vibrant Multi-Layer Concert Stage Atmosphere
      const hueShift = Math.sin(safeTSec * 0.45) * 0.5 + 0.5;
      const hazeGrad = ctx.createRadialGradient(
        width * (0.42 + Math.sin(safeTSec * 0.25) * 0.05),
        height * 0.78,
        width * 0.04,
        width * 0.48,
        height * 0.74,
        width * 0.90
      );
      const rMix = Math.round(48 + hueShift * 88);
      const gMix = Math.round(96 + (1 - hueShift) * 64);
      const bMix = Math.round(255 - hueShift * 22);
      hazeGrad.addColorStop(0, `rgba(${rMix}, ${gMix}, ${bMix}, 0.78)`);
      hazeGrad.addColorStop(0.42, `rgba(109, 58, 232, 0.46)`);
      hazeGrad.addColorStop(0.75, `rgba(30, 39, 118, 0.20)`);
      hazeGrad.addColorStop(1, 'rgba(2, 2, 7, 0)');
      ctx.fillStyle = hazeGrad;
      ctx.fillRect(0, height * 0.24, width, height * 0.76);

      // Vibrant lower-right electric magenta & crimson glow
      const rightHaze = ctx.createRadialGradient(
        width * 0.84,
        height * 0.79,
        10,
        width * 0.82,
        height * 0.79,
        width * 0.64
      );
      rightHaze.addColorStop(0, `rgba(217, 70, 239, ${0.44 + Math.sin(safeTSec * 0.6) * 0.12})`);
      rightHaze.addColorStop(0.45, `rgba(244, 63, 94, ${0.22 + hueShift * 0.16})`);
      rightHaze.addColorStop(1, 'rgba(2, 2, 7, 0)');
      ctx.fillStyle = rightHaze;
      ctx.fillRect(0, height * 0.38, width, height * 0.62);

      // 3. Upward Confetti Light Column
      const beamGrad = ctx.createRadialGradient(
        width * 0.45,
        height * 0.66,
        12,
        width * 0.50,
        height * 0.40,
        height * 0.56
      );
      beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0.36)');
      beamGrad.addColorStop(0.45, 'rgba(129, 140, 248, 0.19)');
      beamGrad.addColorStop(1, 'rgba(2, 2, 7, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, 0, width, height);

      // 4. Stage Lamps + Volumetric Sweeping Light Shafts
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (const lamp of STAGE_LAMPS) {
        const lx = lamp.xFrac * width;
        const ly = lamp.yFrac * height;
        const len = lamp.palette.length;
        const rawCycle = safeTSec * 0.6 + lamp.phase;
        const idxA = ((Math.floor(rawCycle) % len) + len) % len;
        const idxB = (idxA + 1) % len;
        const frac = rawCycle - Math.floor(rawCycle);
        const cA = lamp.palette[idxA];
        const cB = lamp.palette[idxB];
        const r = Math.round(cA[0] + (cB[0] - cA[0]) * frac);
        const g = Math.round(cA[1] + (cB[1] - cA[1]) * frac);
        const b = Math.round(cA[2] + (cB[2] - cA[2]) * frac);

        const sweepAngle = lamp.beamAngle + Math.sin(safeTSec * 0.75 + lamp.phase) * 0.11;
        const beamLen = height * 0.48;
        const spread = width * 0.17;
        const tipX = lx + Math.sin(sweepAngle) * beamLen;
        const tipY = ly - Math.cos(sweepAngle) * beamLen;

        const shaftGrad = ctx.createLinearGradient(lx, ly, tipX, tipY);
        shaftGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.28)`);
        shaftGrad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, 0.08)`);
        shaftGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = shaftGrad;
        ctx.beginPath();
        ctx.moveTo(lx - 4, ly);
        ctx.lineTo(lx + 4, ly);
        ctx.lineTo(tipX + spread, tipY);
        ctx.lineTo(tipX - spread, tipY);
        ctx.closePath();
        ctx.fill();

        const haloR = width * 0.125;
        const halo = ctx.createRadialGradient(lx, ly, 1, lx, ly, haloR);
        halo.addColorStop(0, 'rgba(255, 255, 255, 1)');
        halo.addColorStop(0.18, `rgba(${r}, ${g}, ${b}, 0.96)`);
        halo.addColorStop(0.52, `rgba(${r}, ${g}, ${b}, 0.38)`);
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(lx, ly, haloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(lx, ly, Math.max(3.2, width * 0.011), 0, Math.PI * 2);
        ctx.fill();
      }

      // Secondary lower-left emerald/cyan pin light
      const pinX = width * 0.19;
      const pinY = height * 0.815;
      const pinGlow = ctx.createRadialGradient(pinX, pinY, 1, pinX, pinY, width * 0.095);
      pinGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      pinGlow.addColorStop(0.24, 'rgba(52, 211, 153, 0.9)');
      pinGlow.addColorStop(0.6, 'rgba(16, 185, 129, 0.32)');
      pinGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = pinGlow;
      ctx.beginPath();
      ctx.arc(pinX, pinY, width * 0.095, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 5. Dense Vibrant Concert Confetti Storm
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (animate) {
          f.x += f.vx + Math.sin(safeTSec * 1.45 + f.swayPhase) * 0.00025;
          f.y += f.vy;
          f.spin += f.spinSpeed;
          f.tumble += f.tumbleSpeed;

          if (f.y < 0.04 || f.x < -0.05 || f.x > 1.05) {
            flakes[i] = createFlake(false);
            continue;
          }
        }

        const fx = f.x * width;
        const fy = f.y * height;

        const horizFocus = Math.max(0.2, 1 - Math.abs(f.x - 0.5) * 1.25);
        const vertIllum = Math.max(0.18, Math.pow(Math.min(1, f.y / 0.80), 1.15));
        const glint = Math.abs(Math.cos(f.tumble));
        const alpha = Math.min(0.98, (0.28 + vertIllum * 0.72) * (0.48 + glint * 0.52) * (0.48 + horizFocus * 0.52));

        if (alpha < 0.06) continue;

        let colorStr: string;
        if (f.tint === 'white' && glint > 0.68 && vertIllum > 0.32) {
          colorStr = `rgba(248, 252, 255, ${alpha})`;
        } else if (f.tint === 'cyan') {
          colorStr = `rgba(34, 211, 238, ${alpha})`;
        } else if (f.tint === 'violet') {
          colorStr = `rgba(168, 85, 247, ${alpha})`;
        } else if (f.tint === 'magenta') {
          colorStr = `rgba(244, 63, 94, ${alpha * 0.92})`;
        } else if (f.tint === 'gold') {
          colorStr = `rgba(251, 191, 36, ${alpha * 0.9})`;
        } else {
          colorStr = `rgba(96, 165, 250, ${alpha})`;
        }

        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(f.spin);
        ctx.scale(1, Math.max(0.22, Math.abs(Math.cos(f.tumble))));
        ctx.fillStyle = colorStr;
        const w = f.size;
        const h = f.size * f.aspect;
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.restore();
      }

      // 6. Unified Back Crowd Silhouette + Subtle Optical Rim Light (No Internal Overlap Lines)
      if (backCrowdCtx) {
        backCrowdCtx.clearRect(0, 0, width, crowdH);
        backCrowdCtx.globalCompositeOperation = 'source-over';
        backCrowdCtx.fillStyle = '#c4b5fd';
        for (const person of BACK_CROWD) {
          drawPersonShape(backCrowdCtx, person, width, height, crowdTop, safeTSec);
        }
        // Subtle distant raised cheering arm in midground crowd (x ~ 0.55)
        const midCheerSway = Math.sin(safeTSec * 1.9 + 2.7) * 1.8;
        const midShoulderX = width * 0.555;
        const midShoulderY = height * 0.895 - crowdTop + midCheerSway;
        const midHandX = width * 0.542;
        const midHandY = height * 0.805 - crowdTop + midCheerSway * 0.6;
        backCrowdCtx.beginPath();
        backCrowdCtx.moveTo(midShoulderX - 5.5, midShoulderY);
        backCrowdCtx.quadraticCurveTo(width * 0.562, (midShoulderY + midHandY) * 0.5, midHandX - 3.2, midHandY);
        backCrowdCtx.lineTo(midHandX + 3.2, midHandY);
        backCrowdCtx.quadraticCurveTo(width * 0.570, (midShoulderY + midHandY) * 0.5, midShoulderX + 6.5, midShoulderY);
        backCrowdCtx.closePath();
        backCrowdCtx.fill();
        drawRaisedHand(backCrowdCtx, midHandX, midHandY, 0.85, -0.14);

        // Stamp 1.2px upward backlit edge onto main canvas at subtle opacity
        ctx.save();
        ctx.globalAlpha = 0.22;
        ctx.drawImage(backCrowdCanvas, 0, crowdTop - 1.2, width, crowdH);
        ctx.restore();

        // Recolor exact 100%-opaque unified mask into deep indigo-charcoal stage haze tone
        backCrowdCtx.globalCompositeOperation = 'source-in';
        const backGrad = backCrowdCtx.createLinearGradient(0, crowdH * 0.42, 0, crowdH);
        backGrad.addColorStop(0, '#0a0d1c');
        backGrad.addColorStop(1, '#04050b');
        backCrowdCtx.fillStyle = backGrad;
        backCrowdCtx.fillRect(0, 0, width, crowdH);
        backCrowdCtx.globalCompositeOperation = 'source-over';
        ctx.drawImage(backCrowdCanvas, 0, crowdTop, width, crowdH);
      }

      // 7. Unified Foreground Crowd Silhouette + Realistic Cheering & Phone Hands
      const fanSway = Math.sin(safeTSec * 1.9 + 2.1) * 2.0;
      const phoneX = width * 0.722;
      const phoneY = height * 0.808 + fanSway * 0.45;
      const phoneW = Math.max(15, width * 0.042);
      const phoneH = phoneW * 1.72;

      if (frontCrowdCtx) {
        frontCrowdCtx.clearRect(0, 0, width, crowdH);
        frontCrowdCtx.globalCompositeOperation = 'source-over';
        frontCrowdCtx.fillStyle = '#bae6fd';

        for (const person of FRONT_CROWD) {
          drawPersonShape(frontCrowdCtx, person, width, height, crowdTop, safeTSec);
        }

        // Foreground fan raised cheering arm + natural open hand (x ~ 0.35)
        const leftCheerSway = Math.sin(safeTSec * 1.9 + 2.5) * 2.0;
        const lShoulderX = width * 0.375;
        const lShoulderY = height * 0.925 - crowdTop + leftCheerSway;
        const lElbowX = width * 0.398;
        const lElbowY = height * 0.858 - crowdTop + leftCheerSway * 0.75;
        const lHandX = width * 0.365;
        const lHandY = height * 0.795 - crowdTop + leftCheerSway * 0.55;
        frontCrowdCtx.beginPath();
        frontCrowdCtx.moveTo(lShoulderX - 8, lShoulderY);
        frontCrowdCtx.quadraticCurveTo(lElbowX - 6, lElbowY, lHandX - 3.8, lHandY);
        frontCrowdCtx.lineTo(lHandX + 3.8, lHandY);
        frontCrowdCtx.quadraticCurveTo(lElbowX + 7, lElbowY, lShoulderX + 9, lShoulderY);
        frontCrowdCtx.closePath();
        frontCrowdCtx.fill();
        drawRaisedHand(frontCrowdCtx, lHandX, lHandY, 1.0, -0.22);

        // Forearm holding up the glowing smartphone (fan at x ~ 0.72)
        const rShoulderX = width * 0.768;
        const rShoulderY = height * 0.935 - crowdTop + fanSway;
        const wristX = phoneX + phoneW * 0.54;
        const wristY = phoneY + phoneH * 0.94 - crowdTop;
        frontCrowdCtx.beginPath();
        frontCrowdCtx.moveTo(rShoulderX - 9, rShoulderY);
        frontCrowdCtx.quadraticCurveTo(
          (rShoulderX + wristX) * 0.5 - 6.5,
          (rShoulderY + wristY) * 0.5,
          wristX - 5,
          wristY
        );
        frontCrowdCtx.lineTo(wristX + 5, wristY);
        frontCrowdCtx.quadraticCurveTo(
          (rShoulderX + wristX) * 0.5 + 7.5,
          (rShoulderY + wristY) * 0.5,
          rShoulderX + 10.5,
          rShoulderY
        );
        frontCrowdCtx.closePath();
        frontCrowdCtx.fill();

        // Stamp 1.4px upward soft backlit edge onto main canvas (only outer boundary glows!)
        ctx.save();
        ctx.globalAlpha = 0.2;
        ctx.drawImage(frontCrowdCanvas, 0, crowdTop - 1.4, width, crowdH);
        ctx.restore();

        // Recolor exact 100%-opaque unified mask into rich near-black crowd silhouette
        frontCrowdCtx.globalCompositeOperation = 'source-in';
        const frontGrad = frontCrowdCtx.createLinearGradient(0, crowdH * 0.45, 0, crowdH);
        frontGrad.addColorStop(0, '#04050b');
        frontGrad.addColorStop(1, '#010104');
        frontCrowdCtx.fillStyle = frontGrad;
        frontCrowdCtx.fillRect(0, 0, width, crowdH);
        frontCrowdCtx.globalCompositeOperation = 'source-over';
        ctx.drawImage(frontCrowdCanvas, 0, crowdTop, width, crowdH);
      }

      // Glowing held-up smartphone screen + ambient illumination on hand
      const phoneAura = ctx.createRadialGradient(
        phoneX + phoneW / 2,
        phoneY + phoneH / 2,
        2,
        phoneX + phoneW / 2,
        phoneY + phoneH / 2,
        width * 0.11
      );
      phoneAura.addColorStop(0, 'rgba(224, 242, 254, 0.58)');
      phoneAura.addColorStop(0.5, 'rgba(147, 197, 253, 0.24)');
      phoneAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = phoneAura;
      ctx.fillRect(phoneX - 30, phoneY - 30, phoneW + 60, phoneH + 60);

      ctx.save();
      ctx.translate(phoneX, phoneY);
      ctx.rotate(-0.07);
      // Thin dark phone bezel + luminous display
      ctx.fillStyle = '#07090f';
      ctx.beginPath();
      ctx.roundRect(-1.5, -1.5, phoneW + 3, phoneH + 3, 4);
      ctx.fill();
      ctx.fillStyle = 'rgba(248, 252, 255, 0.96)';
      ctx.beginPath();
      ctx.roundRect(0, 0, phoneW, phoneH, 2.5);
      ctx.fill();
      // Fingers & thumb grip silhouettes along side/corner of phone
      ctx.fillStyle = '#020205';
      ctx.beginPath();
      ctx.ellipse(-0.4, phoneH * 0.58, 2.2, 4.2, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(phoneW * 0.84, phoneH * 0.82, 3.6, 6.0, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    if (prefersReducedMotion) {
      drawFrame(1.2, false);
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    const startTime = performance.now();
    const render = (now: number) => {
      if (!isInView || !isTabVisible) {
        rafId = 0;
        return;
      }
      drawFrame(Math.max(0, (now - startTime) * 0.001), true);
      rafId = requestAnimationFrame(render);
    };

    const kick = () => {
      if (!rafId && isInView && isTabVisible) {
        rafId = requestAnimationFrame(render);
      }
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isInView = entries.some((e) => e.isIntersecting);
          if (isInView) {
            kick();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        kick();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    kick();

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    />
  );
}
