import { test, expect, type Page } from '@playwright/test';

async function verifyBaseVideoAttributes(page: Page) {
  const heroSection = page.locator('#hero');
  await expect(heroSection).toBeVisible();

  const video = heroSection.locator('video');
  await expect(video).toBeVisible();

  // Verify critical autoplay, loop, muted, playsinline attributes
  await expect(video).toHaveAttribute('autoplay', '');
  await expect(video).toHaveAttribute('loop', '');
  await expect(video).toHaveAttribute('muted', '');
  await expect(video).toHaveAttribute('playsinline', '');

  return video;
}

async function verifyActiveVideoPlayback(
  page: Page,
  expectedSrcSubstring: string,
  expectedWidth: number | number[],
  expectedHeight: number | number[]
) {
  await verifyBaseVideoAttributes(page);

  await page.waitForFunction(() => {
    const v = document.querySelector('#hero video') as HTMLVideoElement | null;
    return Boolean(v && !v.paused && v.readyState >= 2 && v.currentTime > 0);
  }, { timeout: 15000 });

  const state = await page.evaluate(() => {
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

  expect(state.paused).toBe(false);
  expect(state.muted).toBe(true);
  expect(state.currentSrc).toContain(expectedSrcSubstring);

  if (Array.isArray(expectedWidth)) {
    expect(expectedWidth).toContain(state.videoWidth);
  } else {
    expect(state.videoWidth).toBe(expectedWidth);
  }

  if (Array.isArray(expectedHeight)) {
    expect(expectedHeight).toContain(state.videoHeight);
  } else {
    expect(state.videoHeight).toBe(expectedHeight);
  }

  // Verify poster fallback fades out when video is playing to prevent ghosting
  const posterFallback = page.locator('[data-testid="hero-poster-fallback"]');
  await expect(posterFallback).toHaveClass(/opacity-0/);
}

async function waitForVideoSrcAndGetState(page: Page, srcSnippet: string) {
  await page.waitForFunction(
    (snip) => {
      const v = document.querySelector('#hero video') as HTMLVideoElement | null;
      return Boolean(v && v.currentSrc.includes(snip));
    },
    srcSnippet,
    { timeout: 15000 }
  );

  return await page.evaluate(() => {
    const v = document.querySelector('#hero video') as HTMLVideoElement;
    return {
      currentSrc: v.currentSrc,
      poster: v.poster,
    };
  });
}

test.describe('Hero Video Background - Responsive & Playback Verification', () => {
  test('desktop user receives desktop video and autoplays smoothly', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/');

    const hero = page.locator('#hero video');
    await expect(hero.locator('source[media="(min-width: 768px)"]')).toHaveAttribute(
      'src',
      '/assets/manzar21/hero-video-desktop.mp4'
    );
    await expect(hero.locator('source[media="(max-width: 767px)"]')).toHaveAttribute(
      'src',
      '/assets/manzar21/hero-video-mobile.mp4'
    );

    await verifyActiveVideoPlayback(page, 'hero-video-desktop.mp4', [1920, 2560], [1080, 1440]);
  });

  test('mobile user receives mobile portrait video and autoplays smoothly', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await verifyActiveVideoPlayback(page, 'hero-video-mobile.mp4', 1080, 1920);
  });

  test('dynamically switches sources on viewport resize across breakpoint', async ({ page }) => {
    // Start at desktop width
    await page.setViewportSize({ width: 1200, height: 800 });
    await page.goto('/');

    await page.waitForFunction(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement | null;
      return Boolean(v && !v.paused && v.readyState >= 2 && v.currentSrc.includes('hero-video-desktop'));
    }, { timeout: 15000 });

    // Resize down to mobile width (< 768px)
    await page.setViewportSize({ width: 375, height: 667 });
    const mobileState = await waitForVideoSrcAndGetState(page, 'hero-video-mobile');
    expect(mobileState.currentSrc).toContain('hero-video-mobile.mp4');
    expect(mobileState.poster).toContain('hero-poster-mobile.jpg');

    // Resize back to desktop width (>= 768px)
    await page.setViewportSize({ width: 1440, height: 900 });
    const desktopState = await waitForVideoSrcAndGetState(page, 'hero-video-desktop');
    expect(desktopState.currentSrc).toContain('hero-video-desktop.mp4');
    expect(desktopState.poster).toContain('hero-poster-desktop.jpg');
  });
});
