/**
 * DEV ONLY. The local helper behind the Brew cropper page (/brew/cropper). It is plugged into
 * the dev server by the dev-only-pages integration in astro.config.mjs and never published.
 *
 * It reads the photos in Downloads/Brew & Marble (never changing them) and writes the crops you save
 * as src/assets/photos/brew/bm-<id>-<n>.jpg, where the gallery picks them up. It can only delete
 * files it made from that folder (names matching CROP_NAME). The older ig-* crops came from the
 * Instagram folder, which is finished, so they are left alone.
 *
 *   GET    /__brew-cropper/list          sources + the crops already saved from each
 *   GET    /__brew-cropper/source/<name> an original photo or video (supports video seeking)
 *   GET    /__brew-cropper/thumb/<name>  a small copy of a photo, for the list
 *   GET    /__brew-cropper/crop/<name>   a saved crop
 *   POST   /__brew-cropper/save?source=  body = cropped image; saved as JPEG
 *   DELETE /__brew-cropper/crop/<name>   remove a saved crop
 */
import { createReadStream } from "node:fs";
import { readdir, stat, unlink } from "node:fs/promises";
import { Buffer } from "node:buffer";
import type { IncomingMessage, ServerResponse } from "node:http";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

export const CROPPER_API = "/__brew-cropper";

/** Where the originals are. Point this at another folder to crop from there. */
const SOURCE_DIR = path.join(homedir(), "Downloads", "Brew & Marble");
const CROP_NAME = /^bm-[a-z0-9]+-\d+\.jpg$/;
/** The biggest crop kept, in pixels: enough for any screen, and it keeps the repo small. */
const MAX_SIZE = 2000;
const MAX_UPLOAD = 100 * 1024 * 1024;
const TYPES: Record<string, { mime: string; kind: "photo" | "video" }> = {
  ".jpg": { mime: "image/jpeg", kind: "photo" },
  ".jpeg": { mime: "image/jpeg", kind: "photo" },
  ".png": { mime: "image/png", kind: "photo" },
  ".webp": { mime: "image/webp", kind: "photo" },
  ".mp4": { mime: "video/mp4", kind: "video" },
  ".mov": { mime: "video/quicktime", kind: "video" },
};

type Source = { name: string; id: string; kind: "photo" | "video" };

function idFor(name: string) {
  return path
    .parse(name)
    .name.toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

const cropNumber = (name: string) => Number(/-(\d+)\.jpg$/.exec(name)?.[1] ?? 0);

async function listSources(dir: string): Promise<Source[]> {
  const names = await readdir(dir);
  return names
    .filter((name) => TYPES[path.extname(name).toLowerCase()])
    .map((name) => ({ name, id: idFor(name), kind: TYPES[path.extname(name).toLowerCase()].kind }))
    .sort((a, b) => (a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === "photo" ? -1 : 1));
}

function json(res: ServerResponse, data: unknown, status = 200) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}

function fail(res: ServerResponse, status: number, message: string) {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/plain");
  res.end(message);
}

/** Streams a file, honouring Range requests so the browser can seek in videos. */
async function sendFile(req: IncomingMessage, res: ServerResponse, file: string) {
  const { size } = await stat(file);
  res.setHeader("Content-Type", TYPES[path.extname(file).toLowerCase()]?.mime ?? "application/octet-stream");
  res.setHeader("Accept-Ranges", "bytes");
  res.setHeader("Cache-Control", "no-store");
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? "");
  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end) {
      res.setHeader("Content-Range", `bytes */${size}`);
      return fail(res, 416, "Bad range");
    }
    res.statusCode = 206;
    res.setHeader("Content-Range", `bytes ${start}-${end}/${size}`);
    res.setHeader("Content-Length", end - start + 1);
    createReadStream(file, { start, end }).pipe(res);
    return;
  }
  res.setHeader("Content-Length", size);
  createReadStream(file).pipe(res);
}

async function readBody(req: IncomingMessage) {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    total += (chunk as Buffer).length;
    if (total > MAX_UPLOAD) throw new Error("Upload too large");
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks);
}

export function brewCropperMiddleware(root: URL) {
  const brewDir = fileURLToPath(new URL("src/assets/photos/brew/", root));

  return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    if (!url.pathname.startsWith(`${CROPPER_API}/`)) return next();

    try {
      const [action = "", rawName = ""] = url.pathname.slice(CROPPER_API.length + 1).split("/");
      const name = decodeURIComponent(rawName);
      const sources = await listSources(SOURCE_DIR);
      const crops = (await readdir(brewDir)).filter((file) => CROP_NAME.test(file));

      if (req.method === "GET" && action === "list") {
        return json(res, {
          sources: sources.map((source) => ({
            name: source.name,
            kind: source.kind,
            crops: crops
              .filter((crop) => crop.startsWith(`bm-${source.id}-`))
              .sort((a, b) => cropNumber(a) - cropNumber(b)),
          })),
        });
      }

      if (req.method === "GET" && action === "source") {
        const source = sources.find((s) => s.name === name);
        if (!source) return fail(res, 404, "No such source");
        return await sendFile(req, res, path.join(SOURCE_DIR, source.name));
      }

      if (req.method === "GET" && action === "thumb") {
        const source = sources.find((s) => s.name === name && s.kind === "photo");
        if (!source) return fail(res, 404, "No such photo");
        const file = path.join(SOURCE_DIR, source.name);
        const thumb = await sharp(file).rotate().resize(120, 160, { fit: "cover" }).jpeg().toBuffer();
        res.setHeader("Content-Type", "image/jpeg");
        res.setHeader("Cache-Control", "max-age=3600");
        return res.end(thumb);
      }

      if (req.method === "GET" && action === "crop") {
        if (!crops.includes(name)) return fail(res, 404, "No such crop");
        return await sendFile(req, res, path.join(brewDir, name));
      }

      if (req.method === "POST" && action === "save") {
        const source = sources.find((s) => s.name === url.searchParams.get("source"));
        if (!source) return fail(res, 400, "Unknown source");
        const body = await readBody(req);
        const taken = crops.filter((crop) => crop.startsWith(`bm-${source.id}-`)).map(cropNumber);
        const file = `bm-${source.id}-${Math.max(0, ...taken) + 1}.jpg`;
        await sharp(body)
          .resize(MAX_SIZE, MAX_SIZE, { fit: "inside", withoutEnlargement: true })
          .jpeg({ quality: 90, mozjpeg: true })
          .toFile(path.join(brewDir, file));
        return json(res, { name: file });
      }

      if (req.method === "DELETE" && action === "crop") {
        if (!crops.includes(name)) return fail(res, 404, "No such crop");
        await unlink(path.join(brewDir, name));
        return json(res, { ok: true });
      }

      return fail(res, 404, "Unknown request");
    } catch (error) {
      return fail(res, 500, error instanceof Error ? error.message : String(error));
    }
  };
}
