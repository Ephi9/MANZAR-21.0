'use client'

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { easing } from 'maath';

interface HeroSceneProps {
  intensity?: number;
}

export default function HeroScene({ intensity = 1 }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const icosahedronRef = useRef<THREE.Mesh>(null);
  const octahedronRef = useRef<THREE.Mesh>(null);
  const boxRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    
    // Mouse parallax
    easing.dampE(
      groupRef.current.rotation,
      [(state.pointer.y * Math.PI) / 10 * intensity, (state.pointer.x * Math.PI) / 10 * intensity, 0],
      0.25,
      delta
    );

    // Subtle individual rotations
    if (torusRef.current) {
      torusRef.current.rotation.x += 0.005 * intensity;
      torusRef.current.rotation.y += 0.01 * intensity;
    }
    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.x -= 0.01 * intensity;
      icosahedronRef.current.rotation.y -= 0.005 * intensity;
    }
    if (octahedronRef.current) {
      octahedronRef.current.rotation.x += 0.008 * intensity;
      octahedronRef.current.rotation.z += 0.012 * intensity;
    }
    if (boxRef.current) {
      boxRef.current.rotation.y += 0.015 * intensity;
      boxRef.current.rotation.z -= 0.01 * intensity;
    }
  });

  return (
    <>
      <Environment preset="city" />
      
      <group ref={groupRef}>
        <Float speed={2 * intensity} rotationIntensity={1 * intensity} floatIntensity={1 * intensity}>
          <mesh ref={torusRef} position={[0, 0, 0]}>
            <torusKnotGeometry args={[1.5, 0.4, 256, 64]} />
            <meshStandardMaterial color="#6366f1" metalness={0.8} roughness={0.2} />
          </mesh>
        </Float>

        <Float speed={1.5 * intensity} rotationIntensity={2 * intensity} floatIntensity={1.5 * intensity}>
          <mesh ref={icosahedronRef} position={[-4, 2, -2]}>
            <icosahedronGeometry args={[0.8, 0]} />
            <meshStandardMaterial color="#ec4899" metalness={0.5} roughness={0.1} />
          </mesh>
        </Float>

        <Float speed={2.5 * intensity} rotationIntensity={1.5 * intensity} floatIntensity={2 * intensity}>
          <mesh ref={octahedronRef} position={[4, -1.5, -3]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#10b981" metalness={0.6} roughness={0.3} />
          </mesh>
        </Float>

        <Float speed={1.8 * intensity} rotationIntensity={1.2 * intensity} floatIntensity={1.8 * intensity}>
          <mesh ref={boxRef} position={[-3, -2, -1]}>
            <boxGeometry args={[0.6, 0.6, 0.6]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.3} roughness={0.4} />
          </mesh>
        </Float>
      </group>

      <ContactShadows 
        position={[0, -4, 0]} 
        opacity={0.4} 
        scale={20} 
        blur={2} 
        far={4.5} 
      />
    </>
  );
}
