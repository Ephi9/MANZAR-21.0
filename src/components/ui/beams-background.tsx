'use client';

import React, { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface HolographicBeamsProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Density of the light pillars.
   * Default: 30
   */
  density?: number;
  /**
   * Speed of the animation.
   * Default: 1
   */
  speed?: number;
  /**
   * Intensity of the chromatic aberration (RGB shift).
   * Default: 2.5
   */
  aberration?: number;
  /**
   * Base color weight (mostly influences the center white-hot area).
   * Default: 50 (opacity percentage)
   */
  opacity?: number;
}

const HolographicBeams = ({
  className,
  density = 30,
  speed = 1,
  aberration = 2.5,
  opacity = 50,
  style,
  ...props
}: HolographicBeamsProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = container.offsetWidth;
    let height = container.offsetHeight;
    let time = 0;
    let animationFrameId: number = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const isMobile =
      typeof window !== "undefined" &&
      (window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches);
    const effDensity = Math.min(density, isMobile ? 14 : 24);

    // --- NOISE GENERATOR (Sine Superposition) ---
    // A cheap way to get smooth, organic noise without a heavy library
    const noise = (x: number, t: number) => {
      return (
        Math.sin(x * 0.01 + t) +
        Math.sin(x * 0.03 + t * 2) * 0.5 +
        Math.sin(x * 0.1 + t * 4) * 0.25
      ) / 1.75; // Normalize roughly to -1..1
    };

    const resize = () => {
      if (!container || !canvas) return;
      width = container.offsetWidth;
      height = container.offsetHeight;
      if (width > 0 && height > 0 && (canvas.width !== width || canvas.height !== height)) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    const drawBeam = (x: number, t: number, color: string, widthMod: number) => {
      // Calculate height based on noise
      const n = noise(x, t * 0.5);
      
      // Beam Geometry
      const beamHeight = height * (0.6 + n * 0.4); 
      const beamWidth = (width / effDensity) * widthMod;

      const gradient = ctx.createLinearGradient(x, height, x, height - beamHeight);
      gradient.addColorStop(0, color); // Base
      gradient.addColorStop(1, "transparent"); // Tip

      ctx.fillStyle = gradient;
      ctx.beginPath();
      // Draw a long thin triangle/trapezoid
      ctx.moveTo(x - beamWidth / 2, height);
      ctx.lineTo(x + beamWidth / 2, height);
      ctx.lineTo(x + beamWidth, height - beamHeight);
      ctx.lineTo(x - beamWidth, height - beamHeight);
      ctx.fill();
    };

    let lastDrawTime = 0;
    const targetFps = isMobile ? 30 : 60;
    const frameInterval = 1000 / targetFps;

    const draw = (now: number = 0) => {
      if (!isVisible || !isTabVisible) {
        animationFrameId = 0;
        return;
      }

      animationFrameId = requestAnimationFrame(draw);

      if (now - lastDrawTime < frameInterval - 1) {
        return;
      }
      lastDrawTime = now;

      ctx.clearRect(0, 0, width, height);
      
      // Enable additive blending for that "Hologram" glowing look
      ctx.globalCompositeOperation = "screen";

      time += 0.01 * speed;
      const beamWidth = width / effDensity;

      for (let i = 0; i <= effDensity; i++) {
        const x = i * beamWidth;
        
        // 1. RED CHANNEL (Shifted Left)
        const rAlpha = (opacity / 100) * (0.5 + 0.5 * Math.cos(i * 0.5 + time));
        drawBeam(
            x - aberration, 
            time + i * 0.1, 
            `rgba(255, 0, 0, ${rAlpha * 0.5})`, 
            1.5
        );

        // 2. BLUE CHANNEL (Shifted Right)
        const bAlpha = (opacity / 100) * (0.5 + 0.5 * Math.sin(i * 0.6 + time * 1.1));
        drawBeam(
            x + aberration, 
            time + i * 0.12 + 10, 
            `rgba(0, 50, 255, ${bAlpha * 0.5})`, 
            1.5
        );

        // 3. GREEN/WHITE CHANNEL (Center - Structure)
        const coreAlpha = (opacity / 100) * (0.6 + 0.4 * Math.sin(i * 0.3 - time));
        drawBeam(
            x, 
            time + i * 0.1 + 5, 
            `rgba(200, 255, 255, ${coreAlpha * 0.3})`, 
            0.8 // Thinner core
        );
      }
    };

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const startAnimation = () => {
      if (prefersReducedMotion) {
        // Render a single static atmospheric frame for reduced-motion users
        draw();
        return;
      }
      if (!animationFrameId && isVisible && isTabVisible) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    // Visibility management: Pause rendering completely when offscreen or tab is backgrounded
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            isVisible = entry.isIntersecting;
          }
          if (isVisible && isTabVisible) {
            startAnimation();
          } else if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = 0;
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(container);
    }

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isVisible && isTabVisible) {
        startAnimation();
      } else if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    window.addEventListener("resize", resize, { passive: true });
    resize();
    startAnimation();

    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (observer) observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [density, speed, aberration, opacity]);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 z-0 overflow-hidden bg-black pointer-events-none", className)}
      style={style}
      {...props}
    >
      <canvas 
        ref={canvasRef} 
        className="block w-full h-full filter blur-[4px] transform-gpu will-change-transform" // Slight blur to merge the RGB channels
      />
      
      {/* Texture Overlay (Scanlines) for extra Holographic feel */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none opacity-20"
        style={{
            backgroundImage: "linear-gradient(rgba(0,0,0,0) 50%, rgba(0,0,0,1) 50%), linear-gradient(90deg, rgba(255,0,0,0.06), rgba(0,255,0,0.02), rgba(0,0,255,0.06))",
            backgroundSize: "100% 4px, 3px 100%"
        }}
      />
      
      {/* Vignette */}
      <div className="absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)] pointer-events-none" />
    </div>
  );
};

export { HolographicBeams };
export default HolographicBeams;
