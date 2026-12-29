/**
 * Brew cropper. DEV ONLY: mounted at /brew/cropper by the dev-only-pages integration in
 * astro.config.mjs and never published.
 *
 * Walks through the Brew & Marble folder (photos, and frames paused from videos), lets you crop squares
 * out of them, and saves each crop into the gallery folder as bm-<id>-<n>.jpg. Cropping happens
 * here at the source's full resolution; the local helper in src/dev-pages/brew-cropper-server.ts
 * only writes and deletes the files.
 */
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import "./cropper.css";

type Source = { name: string; kind: "photo" | "video"; crops: string[] };
type Box = { x: number; y: number; s: number };
type Drag = { mode: "move" | "resize"; startX: number; startY: number; box: Box; scale: number };
type Mode = "loading" | "video" | "crop";

/** Must match CROPPER_API in brew-cropper-server.ts. */
const API = "/__brew-cropper";
/** Smallest crop, in source pixels. */
const MIN_SIZE = 64;
/** Below this the crop will look soft on the Brew wall. */
const SOFT_SIZE = 300;

const sourceUrl = (name: string) => `${API}/source/${encodeURIComponent(name)}`;
const thumbUrl = (name: string) => `${API}/thumb/${encodeURIComponent(name)}`;
const cropUrl = (name: string) => `${API}/crop/${encodeURIComponent(name)}`;

async function fetchSources(): Promise<Source[]> {
  const res = await fetch(`${API}/list`);
  if (!res.ok) throw new Error(await res.text());
  return ((await res.json()) as { sources: Source[] }).sources;
}

function clampBox(box: Box, w: number, h: number): Box {
  const s = Math.round(Math.min(Math.max(box.s, MIN_SIZE), w, h));
  return {
    s,
    x: Math.round(Math.min(Math.max(box.x, 0), w - s)),
    y: Math.round(Math.min(Math.max(box.y, 0), h - s)),
  };
}

function centredBox(w: number, h: number): Box {
  const s = Math.min(w, h);
  return clampBox({ s, x: (w - s) / 2, y: (h - s) / 2 }, w, h);
}

export default function Cropper() {
  const [sources, setSources] = useState<Source[]>([]);
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<Mode>("loading");
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [box, setBox] = useState<Box>({ x: 0, y: 0, s: 0 });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);

  const source = sources[index] as Source | undefined;

  /** Copies an image, canvas or paused video frame into the work canvas at full resolution. */
  const draw = useCallback((from: CanvasImageSource, w: number, h: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d")?.drawImage(from, 0, 0, w, h);
    setDims({ w, h });
    setBox(centredBox(w, h));
  }, []);

  const open = useCallback(
    (next: Source | undefined) => {
      setStatus("");
      if (!next) return;
      if (next.kind === "video") {
        setMode("video");
        return;
      }
      setMode("loading");
      const img = new Image();
      img.onload = () => {
        draw(img, img.naturalWidth, img.naturalHeight);
        setMode("crop");
      };
      img.onerror = () => setStatus(`Could not load ${next.name}`);
      img.src = sourceUrl(next.name);
    },
    [draw],
  );

  async function refresh() {
    setSources(await fetchSources());
  }

  // First load: fetch the list and open the first source.
  useEffect(() => {
    let cancelled = false;
    fetchSources().then(
      (list) => {
        if (cancelled) return;
        setSources(list);
        open(list[0]);
      },
      (error: unknown) =>
        setStatus(`Could not reach the cropper helper (is \`npm run dev\` running?): ${error}`),
    );
    return () => {
      cancelled = true;
    };
  }, [open]);

  // Scroll over the picture to resize the box around its centre.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const factor = event.deltaY > 0 ? 0.95 : 1 / 0.95;
      setBox((b) => {
        const s = b.s * factor;
        return clampBox({ s, x: b.x + (b.s - s) / 2, y: b.y + (b.s - s) / 2 }, dims.w, dims.h);
      });
    };
    frame.addEventListener("wheel", onWheel, { passive: false });
    return () => frame.removeEventListener("wheel", onWheel);
  }, [dims]);

  function goTo(i: number) {
    if (i < 0 || i >= sources.length) return;
    setIndex(i);
    open(sources[i]);
  }

  function grabVideoFrame() {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    video.pause();
    draw(video, video.videoWidth, video.videoHeight);
    setMode("crop");
  }

  function rotate(turn: 1 | -1) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const turned = document.createElement("canvas");
    turned.width = canvas.height;
    turned.height = canvas.width;
    const ctx = turned.getContext("2d");
    if (!ctx) return;
    ctx.translate(turned.width / 2, turned.height / 2);
    ctx.rotate((turn * Math.PI) / 2);
    ctx.drawImage(canvas, -canvas.width / 2, -canvas.height / 2);
    draw(turned, turned.width, turned.height);
  }

  function startDrag(event: ReactPointerEvent<HTMLElement>, dragMode: Drag["mode"]) {
    const frame = frameRef.current;
    if (!frame) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      mode: dragMode,
      startX: event.clientX,
      startY: event.clientY,
      box,
      scale: dims.w / frame.getBoundingClientRect().width,
    };
  }

  function onPointerMove(event: ReactPointerEvent) {
    const d = drag.current;
    if (!d) return;
    const dx = (event.clientX - d.startX) * d.scale;
    const dy = (event.clientY - d.startY) * d.scale;
    if (d.mode === "move") {
      setBox(clampBox({ ...d.box, x: d.box.x + dx, y: d.box.y + dy }, dims.w, dims.h));
    } else {
      const s = Math.min(d.box.s + Math.max(dx, dy), dims.w - d.box.x, dims.h - d.box.y);
      setBox(clampBox({ ...d.box, s }, dims.w, dims.h));
    }
  }

  async function save() {
    const canvas = canvasRef.current;
    if (!canvas || !source) return;
    const out = document.createElement("canvas");
    out.width = box.s;
    out.height = box.s;
    out.getContext("2d")?.drawImage(canvas, box.x, box.y, box.s, box.s, 0, 0, box.s, box.s);
    const blob = await new Promise<Blob | null>((resolve) => out.toBlob(resolve, "image/png"));
    if (!blob) return;
    setBusy(true);
    setStatus("Saving…");
    try {
      const res = await fetch(`${API}/save?source=${encodeURIComponent(source.name)}`, {
        method: "POST",
        body: blob,
      });
      if (!res.ok) throw new Error(await res.text());
      const { name } = (await res.json()) as { name: string };
      await refresh();
      setStatus(`Saved ${name} to the gallery.`);
    } catch (error) {
      setStatus(`Could not save: ${error}`);
    } finally {
      setBusy(false);
    }
  }

  async function remove(name: string) {
    if (!confirm(`Remove ${name} from the gallery? (Your original is not touched.)`)) return;
    const res = await fetch(cropUrl(name), { method: "DELETE" });
    setStatus(res.ok ? `Removed ${name}.` : `Could not remove: ${await res.text()}`);
    await refresh();
  }

  const label = (s: Source, i: number) => `${s.kind === "video" ? "Video" : "Photo"} ${i + 1}`;
  const ready = mode === "crop" && dims.w > 0;

  return (
    <div className="cropper">
      <aside className="panel cropper-list">
        <h2>Brew & Marble ({sources.length})</h2>
        <ol>
          {sources.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                className={i === index ? "cropper-item current" : "cropper-item"}
                onClick={() => goTo(i)}
              >
                {s.kind === "photo" ? (
                  <img src={thumbUrl(s.name)} alt="" loading="lazy" />
                ) : (
                  <span className="cropper-video-thumb">▶</span>
                )}
                <span>{label(s, i)}</span>
                {s.crops.length > 0 && <span className="cropper-done">✓ {s.crops.length}</span>}
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <main className="panel cropper-main">
        <h2>{source ? `${label(source, index)} of ${sources.length}` : "Brew cropper"}</h2>
        <p>
          {mode === "video"
            ? "Play the video, pause on a nice moment, then click “Use this frame”."
            : "Drag the box to move it. Drag its corner, or scroll over the picture, to resize. Save as many crops from one picture as you like."}
        </p>

        <div className="cropper-stage">
          {source?.kind === "video" && (
            <video
              key={source.name}
              ref={videoRef}
              src={sourceUrl(source.name)}
              controls
              muted
              hidden={mode !== "video"}
            />
          )}
          <div
            ref={frameRef}
            className="cropper-frame"
            hidden={mode !== "crop"}
            onPointerMove={onPointerMove}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
          >
            <canvas ref={canvasRef} />
            {ready && (
              <div
                className="cropper-box"
                style={{
                  left: `${(box.x / dims.w) * 100}%`,
                  top: `${(box.y / dims.h) * 100}%`,
                  width: `${(box.s / dims.w) * 100}%`,
                  height: `${(box.s / dims.h) * 100}%`,
                }}
                onPointerDown={(e) => startDrag(e, "move")}
              >
                <div className="cropper-handle" onPointerDown={(e) => startDrag(e, "resize")} />
              </div>
            )}
          </div>
          {mode === "loading" && <p>Loading…</p>}
        </div>

        <div className="cropper-actions">
          <button type="button" className="button" onClick={() => goTo(index - 1)} disabled={index === 0}>
            ← Previous
          </button>
          {mode === "video" && (
            <button type="button" className="button" onClick={grabVideoFrame}>
              Use this frame
            </button>
          )}
          {ready && (
            <>
              <button type="button" className="button" onClick={() => rotate(-1)} title="Rotate left">
                ⟲
              </button>
              <button type="button" className="button" onClick={() => rotate(1)} title="Rotate right">
                ⟳
              </button>
              <button type="button" className="button" onClick={() => setBox(centredBox(dims.w, dims.h))}>
                Biggest
              </button>
              {source?.kind === "video" && (
                <button type="button" className="button" onClick={() => setMode("video")}>
                  Pick another frame
                </button>
              )}
              <button type="button" className="button cropper-save" onClick={save} disabled={busy}>
                Save crop
              </button>
            </>
          )}
          <button
            type="button"
            className="button"
            onClick={() => goTo(index + 1)}
            disabled={index >= sources.length - 1}
          >
            Next →
          </button>
        </div>

        {ready && (
          <p className={box.s < SOFT_SIZE ? "cropper-size soft" : "cropper-size"}>
            Crop: {box.s} × {box.s} px{box.s < SOFT_SIZE && " (small, will look soft on the Brew wall)"}
          </p>
        )}
        {status && <p className="cropper-status">{status}</p>}

        {source && source.crops.length > 0 && (
          <div className="cropper-saved">
            <h3>In the gallery from this one</h3>
            <ul>
              {source.crops.map((crop) => (
                <li key={crop}>
                  <img src={cropUrl(crop)} alt={crop} />
                  <button
                    type="button"
                    className="button"
                    onClick={() => remove(crop)}
                    title={`Remove ${crop}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}
