import { test, expect } from '@playwright/test';

test.describe('Hero Video Background - Responsive & Playback Verification', () => {
  test('desktop user receives desktop video and autoplays smoothly', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/');

    const heroSection = page.locator('#hero');
    await expect(heroSection).toBeVisible();

    const video = heroSection.locator('video');
    await expect(video).toBeVisible();

    // Verify critical autoplay, loop, muted, playsinline attributes
    await expect(video).toHaveAttribute('autoplay', '');
    await expect(video).toHaveAttribute('loop', '');
    await expect(video).toHaveAttribute('muted', '');
    await expect(video).toHaveAttribute('playsinline', '');

    // Verify source tags for desktop & mobile
    const desktopSource = video.locator('source[media="(min-width: 768px)"]');
    await expect(desktopSource).toHaveAttribute('src', '/assets/manzar21/hero-video-desktop.mp4');

    const mobileSource = video.locator('source[media="(max-width: 767px)"]');
    await expect(mobileSource).toHaveAttribute('src', '/assets/manzar21/hero-video-mobile.mp4');

    // Wait for video playback to begin and verify currentTime progresses
    await page.waitForFunction(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement | null;
      return v && !v.paused && v.readyState >= 2 && v.currentTime > 0;
    }, { timeout: 15000 });

    const videoState = await page.evaluate(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement;
      return {
        paused: v.paused,
        muted: v.muted,
        currentSrc: v.currentSrc,
        currentTime: v.currentTime,
        videoWidth: v.videoWidth,
        videoHeight: v.videoHeight,
      };
    });

    expect(videoState.paused).toBe(false);
    expect(videoState.muted).toBe(true);
    expect(videoState.currentSrc).toContain('hero-video-desktop.mp4');
    expect([1920, 2560]).toContain(videoState.videoWidth);
    expect([1080, 1440]).toContain(videoState.videoHeight);

    // Verify poster fallback fades out when video is playing to prevent ghosting
    const posterFallback = page.locator('[data-testid="hero-poster-fallback"]');
    await expect(posterFallback).toHaveClass(/opacity-0/);
  });

  test('mobile user receives mobile portrait video and autoplays smoothly', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const heroSection = page.locator('#hero');
    await expect(heroSection).toBeVisible();

    const video = heroSection.locator('video');
    await expect(video).toBeVisible();

    // Verify critical autoplay, loop, muted, playsinline attributes
    await expect(video).toHaveAttribute('autoplay', '');
    await expect(video).toHaveAttribute('loop', '');
    await expect(video).toHaveAttribute('muted', '');
    await expect(video).toHaveAttribute('playsinline', '');

    // Wait for video playback to begin and verify currentTime progresses
    await page.waitForFunction(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement | null;
      return v && !v.paused && v.readyState >= 2 && v.currentTime > 0;
    }, { timeout: 15000 });

    const videoState = await page.evaluate(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement;
      return {
        paused: v.paused,
        muted: v.muted,
        currentSrc: v.currentSrc,
        currentTime: v.currentTime,
        videoWidth: v.videoWidth,
        videoHeight: v.videoHeight,
      };
    });

    expect(videoState.paused).toBe(false);
    expect(videoState.muted).toBe(true);
    expect(videoState.currentSrc).toContain('hero-video-mobile.mp4');
    expect(videoState.videoWidth).toBe(1080);
    expect(videoState.videoHeight).toBe(1920);

    // Verify poster fallback fades out when video is playing to prevent ghosting
    const posterFallback = page.locator('[data-testid="hero-poster-fallback"]');
    await expect(posterFallback).toHaveClass(/opacity-0/);
  });

  test('dynamically switches sources on viewport resize across breakpoint', async ({ page }) => {
    // Start at desktop width
    await page.setViewportSize({ width: 1200, height: 800 });
    await page.goto('/');

    await page.waitForFunction(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement | null;
      return v && !v.paused && v.readyState >= 2 && v.currentSrc.includes('hero-video-desktop');
    }, { timeout: 15000 });

    // Resize down to mobile width (< 768px)
    await page.setViewportSize({ width: 375, height: 667 });

    await page.waitForFunction(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement | null;
      return v && v.currentSrc.includes('hero-video-mobile');
    }, { timeout: 15000 });

    const mobileState = await page.evaluate(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement;
      return {
        currentSrc: v.currentSrc,
        poster: v.poster,
      };
    });
    expect(mobileState.currentSrc).toContain('hero-video-mobile.mp4');
    expect(mobileState.poster).toContain('hero-poster-mobile.jpg');

    // Resize back to desktop width (>= 768px)
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.waitForFunction(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement | null;
      return v && v.currentSrc.includes('hero-video-desktop');
    }, { timeout: 15000 });

    const desktopState = await page.evaluate(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement;
      return {
        currentSrc: v.currentSrc,
        poster: v.poster,
      };
    });
    expect(desktopState.currentSrc).toContain('hero-video-desktop.mp4');
    expect(desktopState.poster).toContain('hero-poster-desktop.jpg');
  });
});

