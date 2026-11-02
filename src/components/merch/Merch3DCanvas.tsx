'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { easing } from 'maath';

interface Merch3DCanvasProps {
  intensity?: number;
}

interface DynamicStageLightingProps {
  intensity?: number;
  isMobile?: boolean;
}

// 1. Dynamic Stage Spotlight tracking mouse cursor across the page
function DynamicStageLighting({ intensity = 1, isMobile = false }: DynamicStageLightingProps) {
  const followLightRef = useRef<THREE.PointLight>(null);
  const leftAccentRef = useRef<THREE.PointLight>(null);
  const rightAccentRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    if (followLightRef.current && !isMobile) {
      // Smoothly track mouse cursor in normalized viewport space
      const targetX = state.pointer.x * 6.5;
      const targetY = state.pointer.y * 3.0 + 1.2;
      easing.damp3(followLightRef.current.position, [targetX, targetY, 3.8], 0.25, delta);
    }

    if (leftAccentRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
      leftAccentRef.current.intensity = 1.6 * pulse * intensity;
    }

    if (rightAccentRef.current) {
      const pulse = 1 + Math.cos(state.clock.elapsedTime * 1.8) * 0.15;
      rightAccentRef.current.intensity = 1.4 * pulse * intensity;
    }
  });

  return (
    <>
      {/* Soft overall ambient fill */}
      <ambientLight intensity={0.45} />

      {/* Overhead high-key stage keylight */}
      <directionalLight position={[0, 7, 4]} intensity={1.2} color="#ffffff" />

      {/* Dynamic interactive spotlight that follows the user's mouse */}
      <pointLight
        ref={followLightRef}
        position={[0, 2, 4]}
        intensity={2.8 * intensity}
        distance={14}
        color="#f8fafc"
        decay={2}
      />

      {/* Warm Gold / Ruby left rim light */}
      <pointLight
        ref={leftAccentRef}
        position={[-6.5, 1.5, 1.2]}
        intensity={1.6 * intensity}
        distance={12}
        color="#ff3b30"
        decay={2}
      />

      {/* Cool Violet / Cyan right rim light */}
      <pointLight
        ref={rightAccentRef}
        position={[6.5, 1.5, 1.2]}
        intensity={1.4 * intensity}
        distance={12}
        color="#818cf8"
        decay={2}
      />
    </>
  );
}

// 2. Atmospheric 3D Floating Particles (Stage Haze / Embers)
function FloatingFestivalParticles({ count = 120 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, scales] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Spread across wide horizontal stage area
      pos[i * 3] = (Math.random() - 0.5) * 22;     // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1; // z (behind & around garments)
      sc[i] = Math.random() * 0.6 + 0.4;
    }
    return [pos, sc];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const time = state.clock.elapsedTime;
    
    // Slow organic drifting
    pointsRef.current.position.y = Math.sin(time * 0.25) * 0.15;
    
    // Slight mouse tilt parallax and continuous drifting
    const targetTiltX = state.pointer.y * 0.08;
    const targetTiltY = state.pointer.x * 0.12;
    easing.dampE(pointsRef.current.rotation, [targetTiltX, time * 0.015 + targetTiltY, 0], 0.3, delta);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#e2e8f0"
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}



export function Merch3DCanvas({ intensity = 1 }: Merch3DCanvasProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setHasWebGL(Boolean(gl));
    } catch {
      setHasWebGL(false);
    }

    const checkMobile = () => {
      if (typeof window !== 'undefined') {
        setIsMobile(window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    setMounted(true);
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    let inView = true;
    let notHidden = !document.hidden;

    const updateVisibility = () => {
      setIsVisible(inView && notHidden);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inView = entry.isIntersecting;
        }
        updateVisibility();
      },
      { threshold: 0.05 }
    );

    observer.observe(el);

    const handleVisibilityChange = () => {
      notHidden = !document.hidden;
      updateVisibility();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [mounted, hasWebGL]);

  if (!mounted || !hasWebGL) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        className="pointer-events-none h-full w-full"
        camera={{ position: [0, 0, 5], fov: 46 }}
        dpr={[1, isMobile ? 1.2 : 1.5]}
        frameloop={isVisible ? 'always' : 'never'}
        gl={{
          powerPreference: 'low-power',
          antialias: false,
          alpha: true,
        }}
      >
        <DynamicStageLighting intensity={intensity} isMobile={isMobile} />
        <FloatingFestivalParticles count={isMobile ? 35 : 75} />
      </Canvas>
    </div>
  );
}

export default Merch3DCanvas;

