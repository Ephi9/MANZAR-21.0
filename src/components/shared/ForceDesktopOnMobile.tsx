'use client';

import { useEffect } from 'react';

/**
 * Checks if the current client is a mobile device (phone or tablet).
 */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;

  const ua = navigator.userAgent || navigator.vendor || (window as any).opera || '';
  
  // 1. Explicit mobile / phone User Agents
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS|FxiOS/i.test(ua);
  
  // 2. iPadOS 13+ (reports MacIntel, but has multi-touch)
  const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  
  // 3. Touch device with small/mobile screen dimension (portrait or landscape dimension < 1024)
  const hasTouch = 'ontouchstart' in window || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
  const isSmallScreen = window.screen && (window.screen.width < 1024 || window.screen.height < 1024);

  return Boolean(isMobileUA || isIPadOS || (hasTouch && isSmallScreen));
}

/**
 * Calculates and applies desktop viewport on mobile devices.
 */
export function applyDesktopViewport() {
  if (typeof window === 'undefined') return;
  if (!isMobileDevice()) return;

  // Mark HTML root for desktop styling overrides
  document.documentElement.classList.add('forced-desktop');

  const TARGET_DESKTOP_WIDTH = 1280;

  // Calculate actual physical screen width for current orientation
  const screenWidth = window.screen.width || window.innerWidth || 390;
  const screenHeight = window.screen.height || window.innerHeight || 844;
  
  const isLandscape = typeof window.orientation !== 'undefined'
    ? Math.abs(window.orientation as number) === 90
    : window.innerWidth > window.innerHeight;

  const currentAvailableWidth = isLandscape
    ? Math.max(screenWidth, screenHeight)
    : Math.min(screenWidth, screenHeight);

  // Auto-fit scale factor so 1280px fits the phone screen width without horizontal cut-off
  const scale = Math.min(1, Math.max(0.15, currentAvailableWidth / TARGET_DESKTOP_WIDTH));

  let viewportMeta = document.querySelector('meta[name="viewport"]') as HTMLMetaElement | null;
  if (!viewportMeta) {
    viewportMeta = document.createElement('meta');
    viewportMeta.name = 'viewport';
    document.head.appendChild(viewportMeta);
  }

  const viewportContent = `width=${TARGET_DESKTOP_WIDTH}, initial-scale=${scale.toFixed(4)}, minimum-scale=0.2, maximum-scale=5, user-scalable=yes`;
  viewportMeta.setAttribute('content', viewportContent);
}

/**
 * Component that forces the desktop layout whenever the site is opened on mobile devices.
 */
export function ForceDesktopOnMobile() {
  useEffect(() => {
    applyDesktopViewport();

    const handleOrientationOrResize = () => {
      applyDesktopViewport();
    };

    window.addEventListener('orientationchange', handleOrientationOrResize);
    window.addEventListener('resize', handleOrientationOrResize);

    return () => {
      window.removeEventListener('orientationchange', handleOrientationOrResize);
      window.removeEventListener('resize', handleOrientationOrResize);
    };
  }, []);

  return null;
}
