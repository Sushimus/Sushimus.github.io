/**
 * Browser-side helpers for showing a `Photo` (see photos.ts) in a <picture> element.
 * Used by the sliding side columns and the Brew wall.
 */
import type { Photo } from "./photos";

/** Builds <picture><source type="image/avif"><img></picture> for a photo. */
export function createPicture(photo: Photo, sizes: string, className?: string): HTMLPictureElement {
  const picture = document.createElement("picture");
  const source = document.createElement("source");
  source.type = "image/avif";
  const img = document.createElement("img");
  img.alt = "";
  img.decoding = "async";
  if (className) picture.className = className;
  picture.append(source, img);
  showPhoto(picture, photo, sizes);
  return picture;
}

/** Points an existing <picture> (made by createPicture or the same markup) at another photo. */
export function showPhoto(picture: HTMLPictureElement, photo: Photo, sizes: string) {
  const source = picture.querySelector("source");
  const img = picture.querySelector("img");
  if (!source || !img) return;
  source.sizes = sizes;
  source.srcset = photo.avif;
  img.sizes = sizes;
  img.srcset = photo.webp;
  img.src = photo.fallback;
  img.width = photo.width;
  img.height = photo.height;
}

/** Reads a JSON blob embedded in the page with <script type="application/json" id="...">. */
export function readJson<T>(id: string, fallback: T): T {
  const text = document.getElementById(id)?.textContent;
  return text ? (JSON.parse(text) as T) : fallback;
}

export function pick<T>(list: readonly T[]): T | undefined {
  return list[Math.floor(Math.random() * list.length)];
}
