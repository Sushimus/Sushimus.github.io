/**
 * Photo pools used by the sliding side columns and the Brew page.
 * Drop a .jpg/.png/.webp into src/assets/photos/<pool>/ and it is picked up automatically,
 * resized and converted to WebP at build time.
 */
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

type Glob = Record<string, { default: ImageMetadata }>;

const pools = {
  brew: import.meta.glob("../assets/photos/brew/*.{jpg,jpeg,png,webp}", { eager: true }) as Glob,
  me: import.meta.glob("../assets/photos/me/*.{jpg,jpeg,png,webp}", { eager: true }) as Glob,
};

export type PhotoPool = keyof typeof pools;

/** Width every photo is resized to. One size keeps builds fast and lets pages share files. */
const PHOTO_WIDTH = 480;

/** Optimized image URLs for one pool. */
export async function photoUrls(pool: PhotoPool): Promise<string[]> {
  const images = Object.values(pools[pool]).map((m) => m.default);
  const results = await Promise.all(
    images.map((src) => getImage({ src, width: Math.min(PHOTO_WIDTH, src.width), format: "webp" })),
  );
  return results.map((r) => r.src);
}
