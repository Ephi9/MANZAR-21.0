'use client'

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleFieldProps {
  count?: number;
  color?: string;
}

export default function ParticleField({ count = 200, color = '#ffffff' }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const randomBuffer = new Uint32Array(count * 3);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(randomBuffer);
    }
    for (let i = 0; i < count; i++) {
      const rx = randomBuffer[i * 3] / 4294967296;
      const ry = randomBuffer[i * 3 + 1] / 4294967296;
      const rz = randomBuffer[i * 3 + 2] / 4294967296;
      positions[i * 3] = (rx - 0.5) * 20; // x
      positions[i * 3 + 1] = (ry - 0.5) * 20; // y
      positions[i * 3 + 2] = (rz - 0.5) * 10; // z
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    
    const time = state.clock.getElapsedTime();
    
    // Gentle sine wave motion
    pointsRef.current.position.y = Math.sin(time * 0.2) * 0.5;
    pointsRef.current.position.x = Math.cos(time * 0.1) * 0.2;
    pointsRef.current.rotation.y = time * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlesPosition, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color={color}
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
