"use client";

import { useEffect, useRef } from "react";
import type { StaticImageData } from "next/image";
import { watchLook } from "@/app/components/thumb-look/thumb-look";
import defaultStroke from "./default-stroke.json";
import "./brush-reveal.scss";

// A picture painted in over a thumbnail by a round brush, the way the
// discovery museum's visitors paint its walls. One layer of a BrushStack
// (brush-stack.tsx), which lays the resting picture underneath and sizes the
// box.
//
// On hover or focus it replays the stroke in default-stroke.json — brush,
// playback and path, painted by hand — and leaves the picture as far as that
// stroke took it. Pointing away fades the paint out and the next hover starts
// bare.
//
// Built so the first frame of a hover costs no more than any other:
//   - the picture is decoded on mount and drawn ONCE, already scaled to the
//     canvas, into a buffer; each frame is a 1:1 copy of that, not a resample
//   - the brush is one soft dab drawn once into its own small canvas and then
//     stamped with drawImage, rather than a gradient built per dab
//   - sizes are read on hover, not per frame, so nothing forces a layout
//   - the picture is painted straight into the visible canvas with
//     `source-atop` over the stamped dabs — no separate mask to composite
// Nothing runs unless someone is pointing at it.
//
// prefers-reduced-motion skips the brush and fades the picture in whole.

// The brush, under whatever default-stroke.json sets:
//   size     its radius, as a share of the frame's width
//   feather  how much of the radius is soft edge rather than solid
//   spacing  the gap between dabs along a stroke, as a share of the radius
//   opacity  how much one dab lays down; below 1, strokes build up softly
type Brush = { size: number; feather: number; spacing: number; opacity: number };
const BRUSH: Brush = { size: 0.085, feather: 0.85, spacing: 0.25, opacity: 1 };
// How the stroke plays back:
//   speed     against how fast it was painted
//   maxPause  the longest wait between strokes, in ms; longer ones are cut
type Playback = { speed: number; maxPause: number };
const PLAYBACK: Playback = { speed: 1, maxPause: 400 };
// The dab's falloff: solid to the core, a gentle shoulder, then nothing at the rim.
const falloff = (feather: number) => {
  const core = 1 - Math.min(1, Math.max(0, feather));
  return [[0, 1], [core, 1], [core + (1 - core) * 0.45, 0.55], [1, 0]] as const;
};
const FADE_OUT = 300;

// A recorded stroke: [x, y, ms, starts-a-stroke], x and y as shares of the
// frame's width and height, ms from the first touch — with the brush and
// playback it was tuned with.
type BrushPath = [number, number, number, 0 | 1][];
type BrushRecording = { brush: Partial<Brush>; playback?: Partial<Playback>; path: BrushPath };
// When each point of a recording is drawn, in ms from the start of playback:
// pauses between strokes cut to maxPause, then scaled by speed.
const retime = (path: BrushPath, pace: Playback) => {
  let cut = 0;
  return path.map(([, , t, starts], i) => {
    if (i && starts) cut += Math.max(0, t - path[i - 1][2] - pace.maxPause);
    return (t - cut) / Math.max(0.05, pace.speed);
  });
};

// The stroke every layer plays, its brush, and when each of its points is
// drawn — all fixed, so worked out once.
const STROKE = defaultStroke as unknown as BrushRecording;
const STROKE_BRUSH: Brush = { ...BRUSH, ...STROKE.brush };
const TIMES = retime(STROKE.path, { ...PLAYBACK, ...STROKE.playback });

// How long the stroke takes to play, in ms — for anything that has to keep
// time with it.
export const strokeMs = () => TIMES[TIMES.length - 1];

// `follow` makes this a second layer, laid over a first BrushReveal: it waits
// out one whole playback of the stroke, then `follow` ms more, and paints its
// picture with the same stroke on top. While it
// paints, the layer under it fades to `dim`, so the new picture takes over.
//
// `src` can be a sprite: `frames` pictures stacked top to bottom, of which
// this layer paints number `frame` — so every layer of a thumbnail comes from
// one file and one request.
export function BrushReveal({ src, follow, dim = 1, frame: pick = 0, frames = 1 }: { src: StaticImageData; follow?: number; dim?: number; frame?: number; frames?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    // Loaded and decoded now, off the hover's critical path. Ready on load —
    // decode() is only a head start, and can hang or reject in a background
    // tab without the picture being any less usable.
    const img = new window.Image();
    img.decoding = "async";
    let ready = false;
    const loaded = () => { ready = img.naturalWidth > 0; };
    img.addEventListener("load", loaded, { once: true });
    img.src = src.src;
    if (img.complete) loaded();
    img.decode().then(loaded, () => {});

    const picture = document.createElement("canvas");
    const pctx = picture.getContext("2d");
    const stamp = document.createElement("canvas");
    const sctx = stamp.getContext("2d");
    if (!pctx || !sctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;
    let start = 0;
    let w = 0;
    let h = 0;
    let r = 0;
    // The size the stamp was cut at, so it is only rebuilt when that changes.
    const current = STROKE_BRUSH;
    let cut = "";
    // Whether the stroke is playing, and how far into it the last frame got.
    let playing = false;
    let next = 0;
    // The first layer, for a following one to fade as it paints over it.
    const under = follow !== undefined && dim < 1 ? el.parentElement?.querySelector<HTMLCanvasElement>("canvas.nsc-brush-reveal:not(:last-of-type)") ?? null : null;

    // Sizes the canvas and rebuilds the two buffers, only when the frame has
    // actually changed size since the last hover.
    const prepare = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nw = Math.max(1, Math.round(el.clientWidth * dpr));
      const nh = Math.max(1, Math.round(el.clientHeight * dpr));
      if (nw !== w || nh !== h || picture.width !== w) {
        w = el.width = picture.width = nw;
        h = el.height = picture.height = nh;
        // The picture — this layer's frame of the sprite — covering the
        // canvas like object-fit: cover.
        const fw = img.naturalWidth;
        const fh = img.naturalHeight / frames;
        const scale = Math.max(w / fw, h / fh);
        const iw = fw * scale;
        const ih = fh * scale;
        pctx.drawImage(img, 0, pick * fh, fw, fh, (w - iw) / 2, (h - ih) / 2, iw, ih);
      }
      cutStamp();
    };

    // The dab, drawn once per brush and size and then only stamped.
    const cutStamp = () => {
      const key = `${w}:${current.size}:${current.feather}`;
      if (key === cut) return;
      cut = key;
      r = Math.max(2, current.size * w);
      const d = Math.ceil(r * 2);
      stamp.width = stamp.height = d;
      const g = sctx.createRadialGradient(d / 2, d / 2, 0, d / 2, d / 2, r);
      for (const [at, a] of falloff(current.feather)) g.addColorStop(at, `rgba(0,0,0,${a})`);
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, d, d);
    };

    // Dabs from one point to the next, `spacing` apart.
    const line = (ax: number, ay: number, bx: number, by: number) => {
      const step = Math.max(1, r * current.spacing);
      const len = Math.hypot(bx - ax, by - ay);
      ctx.globalAlpha = current.opacity;
      for (let d = 0; d <= len; d += step) {
        const k = len ? d / len : 0;
        ctx.drawImage(stamp, ax + (bx - ax) * k - r, ay + (by - ay) * k - r);
      }
      ctx.globalAlpha = 1;
    };
    const reveal = () => {
      ctx.globalCompositeOperation = "source-atop";
      ctx.drawImage(picture, 0, 0);
      ctx.globalCompositeOperation = "source-over";
    };

    // Dabs go down as black; the picture is then laid on top with source-atop,
    // which keeps it only where a dab is. The stroke plays on its retimed clock.
    const tickTake = (now: number) => {
      if (!playing) return;
      const elapsed = now - start;
      // A following layer, still waiting its turn.
      if (elapsed < 0) {
        frame = requestAnimationFrame(tickTake);
        return;
      }
      // ...and once painting, fading the layer under it in step with the stroke.
      const end = strokeMs();
      if (under) under.style.opacity = String(1 - (1 - dim) * Math.min(1, elapsed / Math.max(1, end)));
      const path = STROKE.path;
      for (; next < path.length && TIMES[next] <= elapsed; next++) {
        const [x, y, , starts] = path[next];
        const prev = path[next - 1];
        if (starts || !prev) line(x * w, y * h, x * w, y * h);
        else line(prev[0] * w, prev[1] * h, x * w, y * h);
      }
      reveal();
      frame = elapsed < end ? requestAnimationFrame(tickTake) : null;
    };

    const look = () => {
      if (!ready) return;
      if (frame !== null) cancelAnimationFrame(frame);
      if (freeing !== null) window.clearTimeout(freeing);
      freeing = null;
      prepare();
      el.style.transition = "none";
      el.style.opacity = "1";
      ctx.clearRect(0, 0, w, h);
      if (still.matches) {
        // A following layer would only cover the first at once; it stays out.
        if (follow !== undefined) return;
        ctx.drawImage(picture, 0, 0);
        el.style.opacity = "0";
        void el.offsetWidth;
        el.style.transition = "";
        el.style.opacity = "1";
        return;
      }
      playing = true;
      next = 0;
      start = performance.now() + (follow === undefined ? 0 : strokeMs() + follow);
      frame = requestAnimationFrame(tickTake);
    };

    // Stops where it got to and fades that out; the next look starts bare.
    // Once the fade is over the canvases are given back — four thumbnail-sized
    // bitmaps between the two layers — and rebuilt on the next look, which
    // costs about a millisecond.
    let freeing: number | null = null;
    const release = () => {
      freeing = null;
      el.width = el.height = picture.width = picture.height = 0;
      w = h = 0;
      cut = "";
    };
    const away = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      el.style.transition = `opacity ${FADE_OUT}ms ease`;
      el.style.opacity = "0";
      if (freeing !== null) window.clearTimeout(freeing);
      freeing = window.setTimeout(release, FADE_OUT + 50);
    };

    el.style.opacity = "0";
    const unwatch = watchLook(el, look, away);
    return () => {
      unwatch();
      if (frame !== null) cancelAnimationFrame(frame);
      if (freeing !== null) window.clearTimeout(freeing);
    };
  }, [src, follow, dim, pick, frames]);

  return <canvas className="nsc-brush-reveal" ref={canvas} aria-hidden="true" />;
}
