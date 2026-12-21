/**
 * DEV ONLY. The local helper behind the Brew cropper page (/brew/cropper). It is plugged into
 * the dev server by the dev-only-pages integration in astro.config.mjs and never published.
 *
 * It reads the Instagram dump in src/assets/photos/brew/instagram/ (never changing it) and writes
 * the crops you save as src/assets/photos/brew/ig-<id>-<n>.jpg, where the gallery picks them up.
 * It can only delete files it made itself (names matching CROP_NAME).
 *
 *   GET    /__brew-cropper/list          sources + the crops already saved from each
 *   GET    /__brew-cropper/source/<name> an Instagram file (supports video seeking)
 *   GET    /__brew-cropper/crop/<name>   a saved crop
 *   POST   /__brew-cropper/save?source=  body = cropped image; saved as JPEG
 *   DELETE /__brew-cropper/crop/<name>   remove a saved crop
 */
import { createReadStream } from "node:fs";
import { readdir, stat, unlink } from "node:fs/promises";
import { Buffer } from "node:buffer";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

export const CROPPER_API = "/__brew-cropper";

const CROP_NAME = /^ig-[a-z0-9]+-\d+\.jpg$/;
const MAX_UPLOAD = 30 * 1024 * 1024;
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
  const match = /instagram_([0-9a-z]+)\./i.exec(name);
  return (match ? match[1] : path.parse(name).name).toLowerCase().replace(/[^a-z0-9]/g, "");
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
  const instagramDir = path.join(brewDir, "instagram");

  return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    if (!url.pathname.startsWith(`${CROPPER_API}/`)) return next();

    try {
      const [action = "", rawName = ""] = url.pathname.slice(CROPPER_API.length + 1).split("/");
      const name = decodeURIComponent(rawName);
      const sources = await listSources(instagramDir);
      const crops = (await readdir(brewDir)).filter((file) => CROP_NAME.test(file));

      if (req.method === "GET" && action === "list") {
        return json(res, {
          sources: sources.map((source) => ({
            name: source.name,
            kind: source.kind,
            crops: crops
              .filter((crop) => crop.startsWith(`ig-${source.id}-`))
              .sort((a, b) => cropNumber(a) - cropNumber(b)),
          })),
        });
      }

      if (req.method === "GET" && action === "source") {
        const source = sources.find((s) => s.name === name);
        if (!source) return fail(res, 404, "No such source");
        return await sendFile(req, res, path.join(instagramDir, source.name));
      }

      if (req.method === "GET" && action === "crop") {
        if (!crops.includes(name)) return fail(res, 404, "No such crop");
        return await sendFile(req, res, path.join(brewDir, name));
      }

      if (req.method === "POST" && action === "save") {
        const source = sources.find((s) => s.name === url.searchParams.get("source"));
        if (!source) return fail(res, 400, "Unknown source");
        const body = await readBody(req);
        const taken = crops.filter((crop) => crop.startsWith(`ig-${source.id}-`)).map(cropNumber);
        const file = `ig-${source.id}-${Math.max(0, ...taken) + 1}.jpg`;
        await sharp(body).jpeg({ quality: 90, mozjpeg: true }).toFile(path.join(brewDir, file));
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
