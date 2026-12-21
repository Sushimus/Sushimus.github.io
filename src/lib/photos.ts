/**
 * Photo pools used by the sliding side columns and the Brew page.
 *
 * Drop a .jpg/.png/.webp straight into src/assets/photos/<pool>/ and it is picked up
 * automatically. Subfolders (instagram/, archive/) are ignored on purpose.
 *
 * Put photos in at full quality: the build makes small AVIF and WebP copies in a couple of
 * widths, and each browser downloads only the one it needs. Never pre-shrink photos for speed.
 */
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

type Glob = Record<string, { default: ImageMetadata }>;

const pools = {
  brew: import.meta.glob("../assets/photos/brew/*.{jpg,jpeg,png,webp}", { eager: true }) as Glob,
  me: import.meta.glob("../assets/photos/me/*.{jpg,jpeg,png,webp}", { eager: true }) as Glob,
};

export type PhotoPool = keyof typeof pools;

/** One photo, ready for a <picture>: `srcset` strings per format, plus a plain fallback URL. */
export type Photo = {
  avif: string;
  webp: string;
  fallback: string;
  width: number;
  height: number;
};

/**
 * Widths generated for every photo. Photos are shown at most ~400px wide, so 480 covers
 * normal screens and 960 covers sharp (2x) screens. Widths larger than the original are
 * skipped, so small photos are never blown up.
 */
const WIDTHS = [480, 960];

function widthsFor(original: number): number[] {
  const fitting = WIDTHS.filter((w) => w < original);
  return fitting.length === WIDTHS.length ? fitting : [...fitting, original];
}

/**
 * Quality per format. The scales differ: AVIF 50 looks about like WebP 75 at ~60% of the size.
 * Shared with ProjectCard.
 */
export const QUALITY = { avif: 50, webp: 75 } as const;

async function srcset(src: ImageMetadata, widths: number[], format: keyof typeof QUALITY) {
  const image = await getImage({ src, widths, format, quality: QUALITY[format] });
  return { srcset: image.srcSet.attribute, src: image.src };
}

async function toPhoto(src: ImageMetadata): Promise<Photo> {
  const widths = widthsFor(src.width);
  const [avif, webp] = await Promise.all([srcset(src, widths, "avif"), srcset(src, widths, "webp")]);
  return { avif: avif.srcset, webp: webp.srcset, fallback: webp.src, width: src.width, height: src.height };
}

const cache = new Map<PhotoPool, Promise<Photo[]>>();

/** All photos in a pool, optimized. Results are shared between pages in one build. */
export function photos(pool: PhotoPool): Promise<Photo[]> {
  let result = cache.get(pool);
  if (!result) {
    result = Promise.all(Object.values(pools[pool]).map((m) => toPhoto(m.default)));
    cache.set(pool, result);
  }
  return result;
}
