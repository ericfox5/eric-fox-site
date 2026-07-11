"use client";

/**
 * Tiny image preload cache for logos drawn into canvas-texture project
 * cards (see textures.ts). Canvas texture generation is synchronous, so
 * any bitmap logo it draws must already be loaded — this preloads and
 * caches the handful of real logo images before the 3D scene mounts.
 */

const cache = new Map<string, HTMLImageElement>();

export function preloadImage(src: string): Promise<void> {
  if (cache.has(src)) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      cache.set(src, img);
      resolve();
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function preloadImages(srcs: string[]): Promise<void[]> {
  return Promise.all(srcs.map(preloadImage));
}

export function getPreloadedImage(src: string): HTMLImageElement | undefined {
  return cache.get(src);
}
