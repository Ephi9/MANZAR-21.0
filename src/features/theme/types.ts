export interface ManzarTheme {
  // Colors
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  mutedTextColor: string;
  cardColor: string;
  borderColor: string;
  glowColor: string;

  // Typography
  fontHeading: string;
  fontBody: string;
  headingScale: number; // 1.0 = default, 1.2 = larger
  letterSpacing: string;
  fontWeight: number;

  // Visual Effects
  grainEnabled: boolean;
  glowIntensity: number; // 0-1
  blurIntensity: number; // 0-1
  particleDensity: number; // 0-1
  parallaxEnabled: boolean;
  threeDIntensity: number; // 0-1
  cursorStyle: 'default' | 'magnetic' | 'glow' | 'dot-ring';
  hoverEffects: boolean;
  scrollEffects: boolean;

  // Animation
  animationSpeed: number; // 0.5 = half speed, 1.0 = normal, 2.0 = double
  transitionStyle: 'smooth' | 'spring' | 'sharp';
  pageTransition: 'fade' | 'curtain' | 'morph' | 'zoom' | 'noise';
  hoverIntensity: number; // 0-1
  scrollAnimationIntensity: number; // 0-1

  // UI
  cardRadius: string;
  buttonRadius: string;
  navigationStyle: 'floating' | 'fixed' | 'hidden';
  cardStyle: 'glass' | 'solid' | 'gradient' | 'outline';
  buttonStyle: 'magnetic' | 'fill' | 'outline' | 'glow';
  backgroundStyle: 'gradient' | 'particles' | 'mesh' | 'solid';

  // Feature Flags
  threeDEnabled: boolean;
}

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  theme: ManzarTheme;
}
