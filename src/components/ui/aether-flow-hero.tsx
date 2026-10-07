"use client";

import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

interface ParticleType {
  x: number;
  y: number;
  directionX: number;
  directionY: number;
  size: number;
  color: string;
  draw: () => void;
  update: () => void;
}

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
  particleColor = 'rgba(191, 128, 255, 0.8)',
  lineColor = 'rgba(200, 150, 255',
  transparent = true,
  densityDivisor = 22000,
  maxDistance = 85,
}) => {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const mouse: { x: number | null; y: number | null; radius: number } = {
      x: null,
      y: null,
      radius: 180,
    };

    class Particle {
      x: number;
      y: number;
      z: number;
      directionX: number;
      directionY: number;
      size: number;
      color: string;
      baseAlpha: number;

      constructor(
        x: number,
        y: number,
        z: number,
        directionX: number,
        directionY: number,
        baseSize: number,
        color: string
      ) {
        this.x = x;
        this.y = y;
        this.z = z;
        // Far perspective particles move slower
        this.directionX = directionX * (0.35 + 0.65 * z);
        this.directionY = directionY * (0.35 + 0.65 * z);
        // Far perspective particles are significantly smaller
        this.size = baseSize * (0.45 + 0.55 * z);
        this.color = color;
        // Far perspective particles have attenuated opacity
        this.baseAlpha = 0.15 + 0.65 * (z * z);
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.globalAlpha = this.baseAlpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
      }

      update() {
        if (!canvas) return;
        if (this.x > canvas.width || this.x < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
          this.directionY = -this.directionY;
        }

        // Mouse collision detection (predominantly affects midground and foreground particles)
        if (mouse.x !== null && mouse.y !== null && this.z > 0.4) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius + this.size) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= forceDirectionX * force * 4 * this.z;
            this.y -= forceDirectionY * force * 4 * this.z;
          }
        }

        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
      }
    }

    function init() {
      if (!canvas) return;
      particles = [];
      // Adjust density divisor for a balanced particle count (12000 gives ~170 particles on 1080p)
      const numberOfParticles = Math.floor((canvas.height * canvas.width) / densityDivisor);
      for (let i = 0; i < numberOfParticles; i++) {
        // z represents depth: 0.25 (deep far perspective) to 1.0 (foreground)
        const z = 0.25 + Math.random() * 0.75;
        const baseSize = Math.random() * 2 + 0.8;
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const directionX = Math.random() * 0.35 - 0.175;
        const directionY = Math.random() * 0.35 - 0.175;
        particles.push(new Particle(x, y, z, directionX, directionY, baseSize, particleColor));
      }
    }

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const connect = () => {
      if (!ctx || !canvas) return;
      const maxDistSq = maxDistance * maxDistance;
      const mX = mouse.x;
      const mY = mouse.y;
      const mRadSq = mouse.radius * mouse.radius;
      
      const len = particles.length;
      for (let a = 0; a < len; a++) {
        const pA = particles[a];
        // Far perspective particles do not create distracting connection webs
        if (pA.z < 0.45) continue;

        for (let b = a + 1; b < len; b++) {
          const pB = particles[b];
          if (pB.z < 0.45) continue;

          const dx = pA.x - pB.x;
          const dy = pA.y - pB.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const avgZ = (pA.z + pB.z) * 0.5;
            const opacityValue = Math.max(0, (1 - distSq / maxDistSq) * 0.35 * avgZ);

            let isNearMouse = false;
            if (mX !== null && mY !== null) {
              const dx_m = pA.x - mX;
              const dy_m = pA.y - mY;
              if (dx_m * dx_m + dy_m * dy_m < mRadSq) {
                isNearMouse = true;
              }
            }

            ctx.strokeStyle = isNearMouse
              ? `rgba(255, 255, 255, ${opacityValue * 1.5})`
              : `${lineColor}, ${opacityValue})`;

            ctx.lineWidth = 0.8 * avgZ;
            ctx.beginPath();
            ctx.moveTo(pA.x, pA.y);
            ctx.lineTo(pB.x, pB.y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!ctx || !canvas) return;
      
      const width = canvas.width;
      const height = canvas.height;

      if (transparent) {
        ctx.clearRect(0, 0, width, height);
      } else {
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, width, height);
      }

      const len = particles.length;
      for (let i = 0; i < len; i++) {
        particles[i].update();
      }
      connect();
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const handleMouseOut = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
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
