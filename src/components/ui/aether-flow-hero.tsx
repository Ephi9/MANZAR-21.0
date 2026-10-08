"use client";

import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

export interface AetherFlowCanvasProps {
  className?: string;
  particleColor?: string;
  lineColor?: string;
  transparent?: boolean;
  densityDivisor?: number;
  maxDistance?: number;
}

export const AetherFlowCanvas: React.FC<AetherFlowCanvasProps> = ({
  className,
  particleColor = 'rgba(192, 132, 252, 0.85)',
  lineColor = 'rgba(180, 140, 250',
  transparent = false,
  densityDivisor = 14000,
  maxDistance = 140,
}) => {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const mouse: { x: number | null; y: number | null; radius: number } = {
      x: null,
      y: null,
      radius: 170,
    };

    const particlePalette = [
      'rgba(192, 132, 252, 0.9)', // electric violet
      'rgba(168, 85, 247, 0.85)', // vivid purple
      'rgba(129, 140, 248, 0.9)', // cosmic indigo
      'rgba(244, 244, 245, 0.95)', // starlight white
      'rgba(216, 180, 254, 0.85)', // lavender glow
    ];

    class Particle {
      x: number;
      y: number;
      directionX: number;
      directionY: number;
      baseSize: number;
      color: string;
      pulseSpeed: number;
      pulsePhase: number;

      constructor(
        x: number,
        y: number,
        directionX: number,
        directionY: number,
        baseSize: number,
        color: string
      ) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.baseSize = baseSize;
        this.color = color;
        this.pulseSpeed = 0.02 + Math.random() * 0.03;
        this.pulsePhase = Math.random() * Math.PI * 2;
      }

      draw() {
        if (!ctx) return;
        this.pulsePhase += this.pulseSpeed;
        const currentSize = this.baseSize * (0.85 + 0.25 * Math.sin(this.pulsePhase));

        ctx.beginPath();
        ctx.arc(this.x, this.y, currentSize, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        if (!canvas) return;
        if (this.x < 0 || this.x > width) {
          this.directionX = -this.directionX;
        }
        if (this.y < 0 || this.y > height) {
          this.directionY = -this.directionY;
        }

        // Mouse collision / gentle repulsion
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.hypot(dx, dy);
          if (distance < mouse.radius && distance > 0) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= forceDirectionX * force * 3.8;
            this.y -= forceDirectionY * force * 3.8;
          }
        }

        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
      }
    }

    let particles: Particle[] = [];

    function init() {
      if (!canvas) return;
      particles = [];
      const isMobile = width < 768;
      const effectiveDivisor = isMobile ? 18000 : densityDivisor;
      const count = Math.max(30, Math.min(160, Math.floor((width * height) / effectiveDivisor)));

      for (let i = 0; i < count; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const speed = isMobile ? 0.35 : 0.55;
        const directionX = (Math.random() - 0.5) * speed;
        const directionY = (Math.random() - 0.5) * speed;
        const baseSize = Math.random() * 1.8 + 1.2;
        const color = particlePalette[i % particlePalette.length];
        particles.push(new Particle(x, y, directionX, directionY, baseSize, color));
      }
    }

    const resizeCanvas = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      init();
    };

    const connect = () => {
      if (!ctx) return;
      const effectiveMaxDist = width < 768 ? 95 : maxDistance;
      const maxDistSq = effectiveMaxDist * effectiveMaxDist;
      const len = particles.length;

      // Particle-to-Particle Dynamic Constellation Lines
      for (let a = 0; a < len; a++) {
        const pA = particles[a];
        for (let b = a + 1; b < len; b++) {
          const pB = particles[b];
          const dx = pA.x - pB.x;
          const dy = pA.y - pB.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const opacity = Math.max(0, (1 - dist / effectiveMaxDist) * 0.45);

            ctx.strokeStyle = `${lineColor}, ${opacity})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(pA.x, pA.y);
            ctx.lineTo(pB.x, pB.y);
            ctx.stroke();
          }
        }
      }

      // Cursor-to-Particle Radiant Interactive Web
      if (mouse.x !== null && mouse.y !== null) {
        const mouseRadius = mouse.radius;
        for (let i = 0; i < len; i++) {
          const p = particles[i];
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouseRadius) {
            const opacity = Math.max(0, (1 - dist / mouseRadius) * 0.7);
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!ctx || !canvas) return;

      if (transparent) {
        ctx.clearRect(0, 0, width, height);
      } else {
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
      }
      connect();
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleColor, lineColor, transparent, densityDivisor, maxDistance]);

  return (
    <canvas
      ref={canvasRef}
      className={className || "absolute top-0 left-0 w-full h-full block"}
    />
  );
};

// The standalone hero component as prompted
export const AetherFlowHero: React.FC = () => {
  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2 + 0.5,
        duration: 0.8,
        ease: "easeInOut",
      },
    }),
  };

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* The canvas is now the primary background */}
      <AetherFlowCanvas />

      {/* Overlay HTML Content */}
      <div className="relative z-10 text-center p-6">
        <motion.div
          custom={0}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6 backdrop-blur-sm"
        >
          <Zap className="h-4 w-4 text-purple-400" />
          <span className="text-sm font-medium text-gray-200">
            Dynamic Rendering Engine
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 font-heading"
        >
          Aether Flow
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl mx-auto text-lg text-gray-400 mb-10"
        >
          An intelligent, adaptive framework for creating fluid digital experiences that feel alive and respond to user interaction in real-time.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
        >
          <button className="px-8 py-4 bg-white text-black font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition-colors duration-300 flex items-center gap-2 mx-auto cursor-pointer">
            Explore the Engine
            <ArrowRight className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default AetherFlowHero;
