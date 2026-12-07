"use client";

import { useEffect, useRef } from "react";

const S = 34; // cell pitch
const C = 28; // cell size
const FX = ["#c6ff3a", "#ff8a6b", "#ff4fa3", "#5ff0d0", "#ffc24a"];

type Fx = { col: string; from: number; until: number };

const DEFAULT_MASK = "radial-gradient(ellipse 52% 46% at 50% 52%, transparent 35%, #000 88%)";

/** Contribution-graph style backdrop. Move or tap to light up squares. */
export default function SquaresField({ mask = DEFAULT_MASK }: { mask?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const host = cv?.parentElement;
    const ctx = cv?.getContext("2d");
    if (!cv || !host || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fx = new Map<number, Fx>();
    let cols = 0, rows = 0, ox = 0, raf = 0, ripple = 0, last = 0;
    let base: number[] = [];
    let pal: string[] = [];

    const rect = (x: number, y: number, s: number) => {
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(x, y, s, s, 5);
      else ctx.rect(x, y, s, s);
      ctx.fill();
    };

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, host.clientWidth, host.clientHeight);
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const i = c * rows + r, x = ox + c * S, y = r * S;
          ctx.globalAlpha = 1;
          ctx.fillStyle = pal[base[i]];
          rect(x, y, C);
          const f = fx.get(i);
          if (f) {
            const left = f.until - now;
            if (left <= 0) fx.delete(i);
            else if (now >= f.from) {
              ctx.globalAlpha = Math.min(1, left / 220);
              ctx.fillStyle = f.col;
              rect(x - 2, y - 2, C + 4);
            }
          }
        }
      }
      ctx.globalAlpha = 1;
      raf = fx.size ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

    const size = () => {
      const w = host.clientWidth, h = host.clientHeight, dpr = window.devicePixelRatio || 1;
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = w + "px"; cv.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / S) + 1; rows = Math.ceil(h / S) + 1;
      ox = (w - cols * S + (S - C)) / 2;
      let seed = 11;
      base = [];
      for (let i = 0; i < cols * rows; i++) {
        seed = (seed * 9301 + 49297) % 233280;
        const v = seed / 233280;
        base.push(v < 0.46 ? 0 : v < 0.7 ? 1 : v < 0.86 ? 2 : v < 0.96 ? 3 : 4);
      }
      const cs = getComputedStyle(document.documentElement);
      pal = [0, 1, 2, 3, 4].map((i) => cs.getPropertyValue(`--sq${i}`).trim());
      draw();
    };

    const lit = (c: number, r: number, col: string, ms: number, delay = 0) => {
      if (c < 0 || r < 0 || c >= cols || r >= rows) return;
      const t = performance.now();
      fx.set(c * rows + r, { col, from: t + delay, until: t + delay + ms });
    };
    const cell = (e: PointerEvent) => {
      const b = host.getBoundingClientRect();
      return [Math.floor((e.clientX - b.left - ox) / S), Math.floor((e.clientY - b.top) / S)];
    };
    const move = (e: PointerEvent) => {
      const n = performance.now();
      if (n - last < 16) return;
      last = n;
      const [cx, cy] = cell(e);
      for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) {
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > 2.2) continue;
        lit(cx + dx, cy + dy, d < 1 ? FX[0] : d < 1.6 ? pal[3] : pal[2], 450 + d * 180);
      }
      kick();
    };
    const down = (e: PointerEvent) => {
      const [cx, cy] = cell(e);
      const col = FX[ripple++ % FX.length];
      for (let dx = -9; dx <= 9; dx++) for (let dy = -9; dy <= 9; dy++) {
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d <= 9) lit(cx + dx, cy + dy, col, 220, d * 40);
      }
      kick();
    };

    const ro = new ResizeObserver(size);
    ro.observe(host);
    size();
    if (!reduce) {
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerdown", down);
    }
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", down);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    />
  );
}
