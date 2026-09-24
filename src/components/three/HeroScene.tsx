'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { easing } from 'maath';

interface HeroSceneProps {
  intensity?: number;
}

// 3D Kaleidoscopic Wireframe Sacred Polyhedron
function KaleidoscopicWireframeCore() {
  const coreRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);

  // Dynamic color cycling uniforms
  const wireColor1 = useRef(new THREE.Color('#fbbf24'));
  const wireColor2 = useRef(new THREE.Color('#818cf8'));
  const wireColor3 = useRef(new THREE.Color('#f472b6'));

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Smoothly cycle wireframe line colors across festival gradient palette
    const hue1 = (time * 0.08) % 1;
    const hue2 = (time * 0.08 + 0.33) % 1;
    const hue3 = (time * 0.08 + 0.66) % 1;

    wireColor1.current.setHSL(hue1, 0.85, 0.65);
    wireColor2.current.setHSL(hue2, 0.85, 0.65);
    wireColor3.current.setHSL(hue3, 0.85, 0.65);

    // Dynamic rotation for each concentric wireframe layer
    if (coreRef.current) {
      coreRef.current.rotation.x = time * 0.25;
      coreRef.current.rotation.y = time * 0.35;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.18;
      ring1Ref.current.rotation.x = Math.sin(time * 0.2) * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 0.14;
      ring2Ref.current.rotation.y = Math.cos(time * 0.2) * 0.3;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = time * 0.08;
    }
  });

  return (
    <group position={[0, 0, -1.5]}>
      {/* 1. Core Rotating Wireframe Icosahedron */}
      <group ref={coreRef}>
        <lineSegments>
          <edgesGeometry args={[new THREE.IcosahedronGeometry(1.6, 1)]} />
          <lineBasicMaterial color="#fbbf24" transparent opacity={0.55} linewidth={1.5} />
        </lineSegments>
        <lineSegments>
          <edgesGeometry args={[new THREE.OctahedronGeometry(1.2, 0)]} />
          <lineBasicMaterial color="#818cf8" transparent opacity={0.65} linewidth={1.5} />
        </lineSegments>
        {/* Luminous vertex point nodes */}
        <points>
          <icosahedronGeometry args={[1.6, 1]} />
          <pointsMaterial color="#fde047" size={0.06} transparent opacity={0.8} />
        </points>
      </group>

      {/* 2. Middle Kaleidoscopic 12-Faceted Wireframe Ring */}
      <group ref={ring1Ref}>
        <lineSegments>
          <edgesGeometry args={[new THREE.TorusGeometry(2.6, 0.35, 8, 12)]} />
          <lineBasicMaterial color="#818cf8" transparent opacity={0.4} />
        </lineSegments>
        <points>
          <torusGeometry args={[2.6, 0.35, 8, 12]} />
          <pointsMaterial color="#c084fc" size={0.05} transparent opacity={0.7} />
        </points>
      </group>

      {/* 3. Outer Sacred Geometric 24-Sided Wireframe Mandala */}
      <group ref={ring2Ref}>
        <lineSegments>
          <edgesGeometry args={[new THREE.TorusGeometry(3.6, 0.15, 6, 24)]} />
          <lineBasicMaterial color="#ec4899" transparent opacity={0.35} />
        </lineSegments>
        <lineSegments>
          <edgesGeometry args={[new THREE.DodecahedronGeometry(3.2, 0)]} />
          <lineBasicMaterial color="#38bdf8" transparent opacity={0.25} />
        </lineSegments>
      </group>

      {/* 4. Deep Atmospheric Geometric Orbitals */}
      <group ref={ring3Ref}>
        <lineSegments>
          <edgesGeometry args={[new THREE.TorusGeometry(4.8, 0.08, 4, 32)]} />
          <lineBasicMaterial color="#a855f7" transparent opacity={0.2} />
        </lineSegments>
      </group>
    </group>
  );
}

export default function HeroScene({ intensity = 1 }: HeroSceneProps) {
  const masterGroupRef = useRef<THREE.Group>(null);
  const spotlightRef = useRef<THREE.SpotLight>(null);

  useFrame((state, delta) => {
    if (!masterGroupRef.current) return;

    // Interactive pointer parallax tilt with smooth damping
    const targetRotX = (state.pointer.y * Math.PI) / 10 * intensity;
    const targetRotY = (state.pointer.x * Math.PI) / 10 * intensity;

    easing.dampE(masterGroupRef.current.rotation, [targetRotX, targetRotY, 0], 0.25, delta);

    // Subtle scale response to mouse movement
    const dist = Math.sqrt(state.pointer.x ** 2 + state.pointer.y ** 2);
    const targetScale = 1 + dist * 0.05 * intensity;
    easing.damp(masterGroupRef.current.scale, 'x', targetScale, 0.25, delta);
    easing.damp(masterGroupRef.current.scale, 'y', targetScale, 0.25, delta);
    easing.damp(masterGroupRef.current.scale, 'z', targetScale, 0.25, delta);

    // Dynamic gradient spotlight tracking mouse
    if (spotlightRef.current) {
      spotlightRef.current.position.x = state.pointer.x * 5;
      spotlightRef.current.position.y = state.pointer.y * 3 + 2;

      // Cycle spotlight color smoothly
      const time = state.clock.getElapsedTime();
      spotlightRef.current.color.setHSL((time * 0.05) % 1, 0.8, 0.6);
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <spotLight
        ref={spotlightRef}
        position={[-6, 5, 5]}
        angle={0.65}
        penumbra={0.75}
        intensity={3.5}
        color="#fbbf24"
        distance={24}
      />
      <pointLight position={[-4, -2, 2]} intensity={1.2} color="#f59e0b" distance={12} />
      <pointLight position={[4, -2, 2]} intensity={1.2} color="#ec4899" distance={12} />

      <group ref={masterGroupRef}>
        <Float speed={1.2 * intensity} rotationIntensity={0.5 * intensity} floatIntensity={0.8 * intensity}>
          <KaleidoscopicWireframeCore />
        </Float>
      </group>
    </>
  );
}
