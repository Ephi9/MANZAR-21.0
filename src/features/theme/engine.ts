import { ManzarTheme } from './types';
import { DEFAULT_THEME } from './presets';

export function themeToCSS(theme: ManzarTheme): Record<string, string> {
  return {
    '--manzar-primary': theme.primaryColor,
    '--manzar-secondary': theme.secondaryColor,
    '--manzar-accent': theme.accentColor,
    '--manzar-background': theme.backgroundColor,
    '--manzar-text': theme.textColor,
    '--manzar-text-muted': theme.mutedTextColor,
    '--manzar-card-bg': theme.cardColor,
    '--manzar-border': theme.borderColor,
    '--manzar-glow': theme.glowColor,

    '--manzar-font-heading': theme.fontHeading,
    '--manzar-font-body': theme.fontBody,
    '--manzar-heading-scale': theme.headingScale.toString(),
    '--manzar-letter-spacing': theme.letterSpacing,
    '--manzar-font-weight': theme.fontWeight.toString(),

    '--manzar-glow-intensity': theme.glowIntensity.toString(),
    '--manzar-blur-intensity': theme.blurIntensity.toString(),
    '--manzar-particle-density': theme.particleDensity.toString(),
    '--manzar-3d-intensity': theme.threeDIntensity.toString(),

    '--manzar-animation-speed': theme.animationSpeed.toString(),
    '--manzar-hover-intensity': theme.hoverIntensity.toString(),
    '--manzar-scroll-intensity': theme.scrollAnimationIntensity.toString(),

    '--manzar-card-radius': theme.cardRadius,
    '--manzar-button-radius': theme.buttonRadius,
  };
}

export function applyTheme(theme: ManzarTheme): void {
  if (typeof document === 'undefined') return;
  const cssVars = themeToCSS(theme);
  for (const [key, value] of Object.entries(cssVars)) {
    document.documentElement.style.setProperty(key, value);
  }
}

export function getThemeFromCSS(): Partial<ManzarTheme> {
  if (typeof window === 'undefined') return {};
  const styles = getComputedStyle(document.documentElement);
  return {
    primaryColor: styles.getPropertyValue('--manzar-primary').trim() || undefined,
    secondaryColor: styles.getPropertyValue('--manzar-secondary').trim() || undefined,
    accentColor: styles.getPropertyValue('--manzar-accent').trim() || undefined,
    backgroundColor: styles.getPropertyValue('--manzar-background').trim() || undefined,
    textColor: styles.getPropertyValue('--manzar-text').trim() || undefined,
    mutedTextColor: styles.getPropertyValue('--manzar-text-muted').trim() || undefined,
    cardColor: styles.getPropertyValue('--manzar-card-bg').trim() || undefined,
    borderColor: styles.getPropertyValue('--manzar-border').trim() || undefined,
    glowColor: styles.getPropertyValue('--manzar-glow').trim() || undefined,
    fontHeading: styles.getPropertyValue('--manzar-font-heading').trim() || undefined,
    fontBody: styles.getPropertyValue('--manzar-font-body').trim() || undefined,
    cardRadius: styles.getPropertyValue('--manzar-card-radius').trim() || undefined,
    buttonRadius: styles.getPropertyValue('--manzar-button-radius').trim() || undefined,
  };
}

export function mergeTheme(partial: Partial<ManzarTheme>, base: ManzarTheme = DEFAULT_THEME): ManzarTheme {
  return {
    ...base,
    ...partial,
  };
}
