"use client";

import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export type ImageItem = string | { src: string; alt?: string };

export interface InfiniteGalleryProps {
  images: ImageItem[];
  speed?: number;
  zSpacing?: number;
  visibleCount?: number;
  falloff?: { near?: number; far?: number };
  fadeSettings?: any;
  blurSettings?: any;
  className?: string;
  style?: React.CSSProperties;
}

// 1x1 obsidian dark placeholder texture while actual photos stream in
function createPlaceholderTexture(): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = 4;
  canvas.height = 4;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#06050c';
    ctx.fillRect(0, 0, 4, 4);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Highly optimized WebGL cloth shader with wave ripples and scroll bending
const createClothMaterial = () => {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: true,
    uniforms: {
      map: { value: null },
      opacity: { value: 1.0 },
      scrollForce: { value: 0.0 },
      time: { value: 0.0 },
      isHovered: { value: 0.0 },
    },
    vertexShader: `
      uniform float scrollForce;
      uniform float time;
      uniform float isHovered;
      varying vec2 vUv;
      
      void main() {
        vUv = uv;
        vec3 pos = position;
        
        // Parabolic curvature based on scroll momentum
        float curveIntensity = scrollForce * 0.06;
        float distSq = dot(pos.xy, pos.xy);
        float curve = distSq * curveIntensity;
        
        // Organic cloth wave ripple
        float ripple1 = sin(pos.x * 2.6 + time * 3.2 + scrollForce * 1.2) * 0.025;
        float ripple2 = cos(pos.y * 3.0 + time * 2.6) * 0.018;
        
        // Interactive hover wave
        float hoverWave = 0.0;
        if (isHovered > 0.5) {
          float phase = pos.x * 3.8 + time * 6.5;
          float damp = smoothstep(-0.5, 0.5, pos.x);
          hoverWave = sin(phase) * 0.06 * damp;
        }
        
        pos.z -= (curve + ripple1 + ripple2 + hoverWave);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D map;
      uniform float opacity;
      uniform float scrollForce;
      varying vec2 vUv;
      
      void main() {
        vec4 color = texture2D(map, vUv);
        
        // Subtle edge luminescence under fast glide
        float edgeGlow = abs(scrollForce) * 0.035;
        color.rgb += vec3(edgeGlow);
        
        gl_FragColor = vec4(color.rgb, color.a * opacity);
      }
    `,
  });
};

function GalleryScene({
  images,
  speed = 1.0,
}: {
  images: ImageItem[];
  speed?: number;
}) {
  const { gl, size } = useThree();
  const isMobile = size.width < 768 || size.width < size.height;

  // Number of active 3D planes in the circular depth buffer
  const visibleCount = isMobile ? 8 : 12;
  const depthRange = 40.0;
  const spacing = depthRange / visibleCount;

  // Normalize image data
  const normalizedImages = useMemo(() => {
    return images.map((img) =>
      typeof img === 'string' ? { src: img, alt: '' } : img
    );
  }, [images]);

  const totalImages = normalizedImages.length;

  // High-performance physics state kept in useRef (ZERO React re-renders in animation loop)
  const scrollZ = useRef(0);
  const velocity = useRef(1.2 * speed);
  const autoPlay = useRef(true);
  const lastInteraction = useRef(Date.now());
  const isDragging = useRef(false);
  const lastTouchY = useRef(0);
  const lastTouchTime = useRef(0);

  // Mesh and Material pools
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const materials = useMemo(() => {
    return Array.from({ length: visibleCount }, () => createClothMaterial());
  }, [visibleCount]);

  // Texture Cache & Asynchronous Progressive Loader
  const texturesRef = useRef<(THREE.Texture | null)[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const loader = new THREE.TextureLoader();
    const placeholder = createPlaceholderTexture();
    texturesRef.current = new Array(totalImages).fill(placeholder);

    let isCancelled = false;

    // Load textures progressively
    normalizedImages.forEach((item, idx) => {
      loader.load(
        item.src,
        (tex) => {
          if (isCancelled) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.generateMipmaps = true;
          texturesRef.current[idx] = tex;
        },
        undefined,
        () => {
          // Keep placeholder on network error
        }
      );
    });

    return () => {
      isCancelled = true;
      placeholder.dispose();
    };
  }, [normalizedImages, totalImages]);

  // Dynamic responsive spatial coordinates
  const spatialPositions = useMemo(() => {
    const positions: { x: number; y: number }[] = [];
    for (let i = 0; i < visibleCount; i++) {
      if (isMobile) {
        // Phone Portrait: Centered squarely with subtle alternate offset
        const alternate = i % 2 === 0 ? 0.22 : -0.22;
        const verticalWobble = i % 3 === 0 ? 0.2 : (i % 3 === 1 ? -0.2 : 0.0);
        positions.push({ x: alternate, y: verticalWobble });
      } else {
        // Desktop: Dramatic 3D sweeping distribution
        const angle = (i * 2.399) % (Math.PI * 2);
        const radius = (i % 3) * 0.85 + 1.25;
        const x = Math.sin(angle) * radius * 1.55;
        const y = Math.cos(angle * 1.25) * 0.95;
        positions.push({ x, y });
      }
    }
    return positions;
  }, [isMobile, visibleCount]);

  // Multi-Input Listeners: Touch (Phone), Mouse Drag & Wheel (Desktop), Keyboard
  useEffect(() => {
    const dom = gl.domElement;
    if (!dom) return;

    // --- Phone Touch Gestures ---
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        lastTouchY.current = e.touches[0].clientY;
        lastTouchTime.current = performance.now();
        autoPlay.current = false;
        lastInteraction.current = Date.now();
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const currentY = e.touches[0].clientY;
        const deltaY = lastTouchY.current - currentY; // Swipe up moves forward
        const now = performance.now();
        const dt = Math.max(now - lastTouchTime.current, 1);

        velocity.current += (deltaY / dt) * 0.75 * speed;
        velocity.current = Math.max(Math.min(velocity.current, 14.0), -14.0);

        lastTouchY.current = currentY;
        lastTouchTime.current = now;
        autoPlay.current = false;
        lastInteraction.current = Date.now();

        if (e.cancelable) e.preventDefault();
      }
    };

    const onTouchEnd = () => {
      lastInteraction.current = Date.now();
    };

    // --- Desktop Mouse Click & Drag ---
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      isDragging.current = true;
      lastTouchY.current = e.clientY;
      lastTouchTime.current = performance.now();
      autoPlay.current = false;
      lastInteraction.current = Date.now();
      dom.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current || e.pointerType === 'touch') return;
      const deltaY = lastTouchY.current - e.clientY;
      const now = performance.now();
      const dt = Math.max(now - lastTouchTime.current, 1);

      velocity.current += (deltaY / dt) * 0.65 * speed;
      velocity.current = Math.max(Math.min(velocity.current, 12.0), -12.0);

      lastTouchY.current = e.clientY;
      lastTouchTime.current = now;
      lastInteraction.current = Date.now();
    };

    const onPointerUp = () => {
      isDragging.current = false;
      lastInteraction.current = Date.now();
      dom.style.cursor = 'grab';
    };

    // --- Desktop Mouse Wheel & Trackpad ---
    const onWheel = (e: WheelEvent) => {
      const rawDelta = e.deltaY;
      const delta = Math.sign(rawDelta) * Math.min(Math.abs(rawDelta), 60);
      velocity.current += delta * 0.028 * speed;
      velocity.current = Math.max(Math.min(velocity.current, 14.0), -14.0);
      autoPlay.current = false;
      lastInteraction.current = Date.now();
      if (e.cancelable) e.preventDefault();
    };

    // --- Keyboard Navigation ---
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        velocity.current += 3.2 * speed;
        autoPlay.current = false;
        lastInteraction.current = Date.now();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        velocity.current -= 3.2 * speed;
        autoPlay.current = false;
        lastInteraction.current = Date.now();
      }
    };

    dom.addEventListener('touchstart', onTouchStart, { passive: false });
    dom.addEventListener('touchmove', onTouchMove, { passive: false });
    dom.addEventListener('touchend', onTouchEnd, { passive: true });
    dom.addEventListener('touchcancel', onTouchEnd, { passive: true });

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    dom.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    dom.style.cursor = 'grab';

    return () => {
      dom.removeEventListener('touchstart', onTouchStart);
      dom.removeEventListener('touchmove', onTouchMove);
      dom.removeEventListener('touchend', onTouchEnd);
      dom.removeEventListener('touchcancel', onTouchEnd);

      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      dom.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [gl, speed]);

  // Buttery-smooth animation loop (60-120 FPS on all devices)
  useFrame((state, delta) => {
    // Resume auto-play after 2.2 seconds of user inactivity
    if (!isDragging.current && Date.now() - lastInteraction.current > 2200) {
      autoPlay.current = true;
    }

    // Smooth continuous auto-cruise
    if (autoPlay.current) {
      const targetCruise = 1.35 * speed;
      velocity.current += (targetCruise - velocity.current) * Math.min(delta * 2.2, 0.1);
    }

    // Damping friction
    velocity.current *= Math.pow(0.92, delta * 60);

    // Advance global depth scroll
    scrollZ.current += velocity.current * delta * 5.0;

    const time = state.clock.getElapsedTime();
    const scrollForce = Math.min(Math.max(velocity.current * 0.35, -2.0), 2.0);

    // Update each plane along the infinite loop
    for (let i = 0; i < visibleCount; i++) {
      const baseZ = i * spacing;
      const wrappedZ = ((baseZ + scrollZ.current) % depthRange + depthRange) % depthRange;
      const cycle = Math.floor((baseZ + scrollZ.current) / depthRange);
      const imgIdx = totalImages > 0
        ? ((i + cycle * visibleCount) % totalImages + totalImages) % totalImages
        : 0;

      const texture = texturesRef.current[imgIdx];
      const mat = materials[i];

      // Update material uniforms
      if (mat) {
        if (texture && mat.uniforms.map.value !== texture) {
          mat.uniforms.map.value = texture;
        }
        mat.uniforms.time.value = time;
        mat.uniforms.scrollForce.value = scrollForce;

        // Opacity fade curve (crisp and visible for >80% of travel)
        let opacity = 1.0;
        if (wrappedZ < 5.0) {
          opacity = Math.max(0.0, wrappedZ / 5.0);
        } else if (wrappedZ > 35.0 && wrappedZ <= 40.5) {
          opacity = Math.max(0.0, 1.0 - (wrappedZ - 35.0) / 5.5);
        } else if (wrappedZ > 40.5) {
          opacity = 0.0;
        }
        mat.uniforms.opacity.value = opacity;
      }

      // Update 3D mesh position and aspect ratio
      const mesh = meshRefs.current[i];
      if (mesh) {
        const worldZ = wrappedZ - depthRange + 2.5;
        const pos = spatialPositions[i] || { x: 0, y: 0 };
        mesh.position.set(pos.x, pos.y, worldZ);

        // Responsive card dimensions preserving photo aspect ratio
        if (texture && texture.image && texture.image.width && texture.image.height) {
          const imgAspect = texture.image.width / texture.image.height;
          if (isMobile) {
            const baseW = imgAspect > 1.2 ? 3.3 : (imgAspect < 0.85 ? 2.3 : 2.7);
            mesh.scale.set(baseW, baseW / imgAspect, 1);
          } else {
            const baseW = imgAspect > 1.2 ? 4.5 : (imgAspect < 0.85 ? 2.9 : 3.7);
            mesh.scale.set(baseW, baseW / imgAspect, 1);
          }
        }
      }
    }
  });

  return (
    <group>
      {Array.from({ length: visibleCount }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          material={materials[i]}
          onPointerEnter={() => {
            if (materials[i]?.uniforms?.isHovered) {
              materials[i].uniforms.isHovered.value = 1.0;
            }
          }}
          onPointerLeave={() => {
            if (materials[i]?.uniforms?.isHovered) {
              materials[i].uniforms.isHovered.value = 0.0;
            }
          }}
        >
          <planeGeometry args={[1, 1, 24, 24]} />
        </mesh>
      ))}
    </group>
  );
}

export default function InfiniteGallery({
  images,
  speed = 1.0,
  className = 'w-full h-full',
  style,
}: InfiniteGalleryProps) {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return (
      <div className={`${className} bg-black flex items-center justify-center p-4`} style={style}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-h-screen overflow-y-auto w-full">
          {images.map((img, i) => {
            const src = typeof img === 'string' ? img : img.src;
            const alt = typeof img === 'string' ? '' : img.alt || '';
            return (
              <img
                key={i}
                src={src}
                alt={alt}
                className="w-full h-44 object-cover rounded-xl border border-white/10"
                loading="lazy"
              />
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={`${className} bg-black relative select-none touch-none`} style={style}>
      <Canvas
        camera={{ position: [0, 0, 0], fov: 52 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 1.5]}
      >
        <GalleryScene images={images} speed={speed} />
      </Canvas>
    </div>
  );
}

export { InfiniteGallery };
