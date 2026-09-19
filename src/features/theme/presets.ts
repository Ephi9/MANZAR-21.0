import { ManzarTheme, ThemePreset } from './types';

export const MANZAR_DARK: ManzarTheme = {
  // Colors
  primaryColor: '#6366f1',
  secondaryColor: '#8b5cf6',
  accentColor: '#f59e0b',
  backgroundColor: '#0a0a0f',
  textColor: '#f1f5f9',
  mutedTextColor: '#64748b',
  cardColor: 'rgba(15,15,25,0.8)',
  borderColor: 'rgba(99,102,241,0.2)',
  glowColor: '#6366f1',

  // Typography
  fontHeading: '"Space Grotesk", sans-serif',
  fontBody: '"Inter", sans-serif',
  headingScale: 1.0,
  letterSpacing: 'normal',
  fontWeight: 400,

  // Visual Effects
  grainEnabled: true,
  glowIntensity: 0.8,
  blurIntensity: 0.8,
  particleDensity: 0.8,
  parallaxEnabled: true,
  threeDIntensity: 0.8,
  cursorStyle: 'magnetic',
  hoverEffects: true,
  scrollEffects: true,

  // Animation
  animationSpeed: 1.0,
  transitionStyle: 'smooth',
  pageTransition: 'fade',
  hoverIntensity: 0.8,
  scrollAnimationIntensity: 0.8,

  // UI
  cardRadius: '16px',
  buttonRadius: '8px',
  navigationStyle: 'floating',
  cardStyle: 'glass',
  buttonStyle: 'magnetic',
  backgroundStyle: 'gradient',

  // Feature Flags
  threeDEnabled: true,
};

export const DEFAULT_THEME = MANZAR_DARK;

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'manzar-dark',
    name: 'MANZAR DARK',
    description: 'Deep cinematic dark theme',
    theme: MANZAR_DARK,
  },
  {
    id: 'manzar-neon',
    name: 'MANZAR NEON',
    description: 'High-energy cyberpunk',
    theme: {
      ...MANZAR_DARK,
      primaryColor: '#06b6d4',
      secondaryColor: '#ec4899',
      accentColor: '#22d3ee',
      backgroundColor: '#050510',
      textColor: '#e2e8f0',
      cardColor: 'rgba(5,5,20,0.9)',
      glowColor: '#06b6d4',
      glowIntensity: 1.0,
      particleDensity: 1.0,
      cardStyle: 'gradient',
      buttonStyle: 'glow',
    },
  },
  {
    id: 'manzar-minimal',
    name: 'MANZAR MINIMAL',
    description: 'Clean editorial',
    theme: {
      ...MANZAR_DARK,
      primaryColor: '#ffffff',
      secondaryColor: '#a3a3a3',
      accentColor: '#f43f5e',
      backgroundColor: '#0f0f0f',
      textColor: '#fafafa',
      mutedTextColor: '#737373',
      cardColor: 'rgba(20,20,20,0.9)',
      glowColor: 'transparent',
      grainEnabled: false,
      glowIntensity: 0.2,
      blurIntensity: 0.2,
      particleDensity: 0.2,
      threeDIntensity: 0.2,
      cardStyle: 'solid',
      buttonStyle: 'fill',
    },
  },
  {
    id: 'manzar-art',
    name: 'MANZAR ART',
    description: 'Warm experimental',
    theme: {
      ...MANZAR_DARK,
      primaryColor: '#ef4444',
      secondaryColor: '#f97316',
      accentColor: '#eab308',
      backgroundColor: '#1a0a0a',
      textColor: '#fef2f2',
      cardColor: 'rgba(30,15,15,0.8)',
      glowColor: '#ef4444',
      grainEnabled: true,
      cardStyle: 'outline',
      buttonStyle: 'outline',
    },
  },
  {
    id: 'manzar-light',
    name: 'MANZAR LIGHT',
    description: 'Bright modern festival',
    theme: {
      ...MANZAR_DARK,
      primaryColor: '#4f46e5',
      secondaryColor: '#7c3aed',
      accentColor: '#f59e0b',
      backgroundColor: '#fafafa',
      textColor: '#1e1b4b',
      mutedTextColor: '#6b7280',
      cardColor: 'rgba(255,255,255,0.9)',
      borderColor: 'rgba(79,70,229,0.15)',
      glowColor: '#4f46e5',
      grainEnabled: false,
      glowIntensity: 0.4,
      blurIntensity: 0.4,
      particleDensity: 0.4,
      cardStyle: 'solid',
      buttonStyle: 'fill',
    },
  },
];
