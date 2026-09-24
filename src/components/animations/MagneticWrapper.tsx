'use client'

import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface MagneticWrapperProps {
  children: React.ReactNode;
  containerIntensity?: number;
  contentIntensity?: number;
  className?: string;
}

export function MagneticWrapper({ 
  children, 
  containerIntensity = 0.35,
  contentIntensity = 0.65,
  className = '' 
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  
  const containerX = useSpring(useTransform(x, (val) => val * containerIntensity), springConfig);
  const containerY = useSpring(useTransform(y, (val) => val * containerIntensity), springConfig);
  
  const contentX = useSpring(useTransform(x, (val) => val * contentIntensity), springConfig);
  const contentY = useSpring(useTransform(y, (val) => val * contentIntensity), springConfig);

  const rectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);

  const handleMouseEnter = () => {
    if (isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rectRef.current = {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || !ref.current) return;
    if (!rectRef.current) {
      const rect = ref.current.getBoundingClientRect();
      rectRef.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
    }
    const rect = rectRef.current;
    if (!rect) return;
    
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (isTouch) return;
    x.set(0);
    y.set(0);
  };

  if (isTouch) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      <motion.div
        style={{ x: containerX, y: containerY }}
        className="w-full h-full flex items-center justify-center"
      >
        <motion.div style={{ x: contentX, y: contentY }}>
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

export default MagneticWrapper;
