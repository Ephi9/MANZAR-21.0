'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { easing } from 'maath';

interface HeroSceneProps {
  intensity?: number;
}

// Symmetrical kaleidoscopic crystal node
function KaleidoscopeCrystal({
  position,
  rotation,
  color,
  scale = 1,
  geometryType = 'icosahedron',
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  scale?: number;
  geometryType?: 'icosahedron' | 'octahedron' | 'dodecahedron';
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.3;
      meshRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh ref={meshRef}>
        {geometryType === 'icosahedron' && <icosahedronGeometry args={[0.7, 0]} />}
        {geometryType === 'octahedron' && <octahedronGeometry args={[0.8, 0]} />}
        {geometryType === 'dodecahedron' && <dodecahedronGeometry args={[0.75, 0]} />}
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.15}
          roughness={0.15}
          metalness={0.2}
          transmission={0.7}
          thickness={0.8}
          transparent={true}
          opacity={0.75}
        />
      </mesh>

      {/* Subtle glowing wireframe cage for futuristic prismatic effect */}
      <lineSegments ref={wireRef}>
        <edgesGeometry
          args={[
            geometryType === 'icosahedron'
              ? new THREE.IcosahedronGeometry(0.72, 0)
              : geometryType === 'octahedron'
              ? new THREE.OctahedronGeometry(0.82, 0)
              : new THREE.DodecahedronGeometry(0.77, 0),
          ]}
        />
        <lineBasicMaterial color={color} transparent opacity={0.35} />
      </lineSegments>
    </group>
  );
}

// Symmetrical Kaleidoscope Ring orbiting outside the central text zone
function KaleidoscopeRing({
  count = 8,
  radius = 4.8,
  zDepth = -3.5,
  direction = 1,
  colors,
  geometryType = 'icosahedron',
  speed = 0.2,
}: {
  count?: number;
  radius?: number;
  zDepth?: number;
  direction?: number;
  colors: string[];
  geometryType?: 'icosahedron' | 'octahedron' | 'dodecahedron';
  speed?: number;
}) {
  const ringRef = useRef<THREE.Group>(null);

  const items = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const color = colors[i % colors.length];
      return {
        id: i,
        position: [x, y, zDepth] as [number, number, number],
        rotation: [0, 0, angle] as [number, number, number],
        color,
      };
    });
  }, [count, radius, zDepth, colors]);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * speed * direction;
    }
  });

  return (
    <group ref={ringRef}>
      {items.map((item) => (
        <KaleidoscopeCrystal
          key={item.id}
          position={item.position}
          rotation={item.rotation}
          color={item.color}
          geometryType={geometryType}
        />
      ))}
    </group>
  );
}

export default function HeroScene({ intensity = 1 }: HeroSceneProps) {
  const masterGroupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  // Palette: Gold, Indigo, Violet, Cyan
  const innerColors = ['#6366f1', '#a855f7', '#ec4899', '#f59e0b'];
  const outerColors = ['#38bdf8', '#818cf8', '#f43f5e', '#fbbf24'];

  useFrame((state, delta) => {
    if (!masterGroupRef.current) return;

    // Interactive pointer parallax with smooth damping
    const targetRotX = (state.pointer.y * Math.PI) / 8 * intensity;
    const targetRotY = (state.pointer.x * Math.PI) / 8 * intensity;

    easing.dampE(masterGroupRef.current.rotation, [targetRotX, targetRotY, 0], 0.3, delta);

    // Interactive breathing scale based on pointer distance from center
    const pointerDist = Math.sqrt(state.pointer.x ** 2 + state.pointer.y ** 2);
    const targetScale = 1 + pointerDist * 0.08 * intensity;
    easing.damp(masterGroupRef.current.scale, 'x', targetScale, 0.3, delta);
    easing.damp(masterGroupRef.current.scale, 'y', targetScale, 0.3, delta);
    easing.damp(masterGroupRef.current.scale, 'z', targetScale, 0.3, delta);

    // Moving light follows mouse to create dynamic facet glints
    if (lightRef.current) {
      lightRef.current.position.x = state.pointer.x * 6;
      lightRef.current.position.y = state.pointer.y * 4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight ref={lightRef} position={[0, 0, 4]} intensity={2.5} color="#c084fc" distance={15} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-5, -8, -2]} intensity={0.8} color="#6366f1" />

      <group ref={masterGroupRef}>
        <Float speed={1.5 * intensity} rotationIntensity={0.8 * intensity} floatIntensity={1.2 * intensity}>
          {/* Inner 8-Fold Symmetrical Kaleidoscope Ring (Radius: 4.6, deep in Z space) */}
          <KaleidoscopeRing
            count={8}
            radius={4.8}
            zDepth={-3.0}
            direction={1}
            colors={innerColors}
            geometryType="icosahedron"
            speed={0.15}
          />

          {/* Outer 6-Fold Counter-Rotating Symmetrical Ring (Radius: 6.6, further back) */}
          <KaleidoscopeRing
            count={6}
            radius={6.8}
            zDepth={-4.5}
            direction={-1}
            colors={outerColors}
            geometryType="octahedron"
            speed={0.1}
          />

          {/* Deep Background Prismatic Mandala Ring (Radius: 8.5, Z: -6) */}
          <KaleidoscopeRing
            count={12}
            radius={8.8}
            zDepth={-6.0}
            direction={0.5}
            colors={['#818cf8', '#c084fc', '#f472b6']}
            geometryType="dodecahedron"
            speed={0.06}
          />
        </Float>
      </group>
    </>
  );
}

