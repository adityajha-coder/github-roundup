"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, animate, motion, useMotionValue } from "framer-motion";
import type { Wrap } from "@/lib/types";
import { CARDS } from "./cards";
import MusicToggle from "./MusicToggle";
import { track } from "@/lib/analytics";

const DUR = 15; // seconds per card (includes 2-beat intro)

export default function Story({ wrap }: { wrap: Wrap }) {
  const n = CARDS.length;
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);
  const down = useRef(0);

  useEffect(() => {
    track("wrap_viewed", {
      username: wrap.login,
      year: wrap.year,
      persona: wrap.persona.type,
      contributions: wrap.totals.contributions,
    });
  }, [wrap.login, wrap.year, wrap.persona.type, wrap.totals.contributions]);

  const go = (d: number) => {
    setIdx((i) => {
      const next = Math.max(0, Math.min(n - 1, i + d));
      if (next !== i) setDir(d);
      return next;
    });
  };
  const goRef = useRef(go);
  goRef.current = go;

  // Reset the bar when the card changes, then run it (pause keeps the current value).
  useEffect(() => { progress.set(0); }, [idx, progress]);
  useEffect(() => {
    if (paused || idx === n - 1) return;
    const c = animate(progress, 1, {
      duration: DUR * (1 - progress.get()),
      ease: "linear",
      onComplete: () => goRef.current(1),
    });
    return () => c.stop();
  }, [idx, paused, n, progress]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); goRef.current(1); }
      if (e.key === "ArrowLeft") goRef.current(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const Card = CARDS[idx];

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex h-[100dvh] items-center justify-center gap-5 bg-[#050505] px-4">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={idx === 0}
          aria-label="Previous card"
          className="hidden h-11 w-11 flex-none place-items-center rounded-full border border-white/20 bg-white/10 text-lg text-white transition hover:bg-white/20 active:scale-95 disabled:pointer-events-none disabled:opacity-25 sm:grid"
        >
          ←
        </button>
        <div
          className="relative aspect-[9/16] h-[min(100dvh,880px)] max-w-full touch-manipulation select-none overflow-hidden rounded-[28px] bg-[#0b0708] text-white [container-type:size]"
          onPointerDown={() => { down.current = performance.now(); setPaused(true); }}
          onPointerUp={(e) => {
            setPaused(false);
            if ((e.target as HTMLElement).closest("[data-act]")) return;
            if (performance.now() - down.current < 250) {
              const r = e.currentTarget.getBoundingClientRect();
              go(e.clientX - r.left < r.width * 0.35 ? -1 : 1);
            }
          }}
          onPointerCancel={() => setPaused(false)}
          onPointerLeave={() => setPaused(false)}
        >
          <div className="absolute left-[6cqw] right-[6cqw] top-[3.5cqw] z-30 flex gap-[1cqw] drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]">
            {CARDS.map((_, i) => (
              <div key={i} className="h-[max(3px,.8cqw)] flex-1 overflow-hidden rounded-full bg-white/30">
                {i < idx || (idx === n - 1 && i === idx) ? (
                  <div className="h-full w-full bg-white" />
                ) : i === idx ? (
                  <motion.div className="h-full w-full origin-left bg-white" style={{ scaleX: progress }} />
                ) : null}
              </div>
            ))}
          </div>
          <div className="absolute right-[5cqw] top-[6.4cqw] z-30 flex items-center gap-[2.4cqw]">
            <MusicToggle />
            <Link
              data-act="close"
              href="/"
              aria-label="Close"
              onPointerDown={(e) => e.stopPropagation()}
              className="grid h-[6.2cqw] w-[6.2cqw] place-items-center rounded-full border border-white/25 bg-black/40 font-mono text-[3cqw] text-white/90 backdrop-blur-md transition hover:bg-black/55 active:scale-95"
            >
              ✕
            </Link>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: `${dir * 6}%` }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: `${-dir * 6}%` }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Card wrap={wrap} onReplay={() => { setDir(-1); setIdx(0); }} />
            </motion.div>
          </AnimatePresence>
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={idx === n - 1}
          aria-label="Next card"
          className="hidden h-11 w-11 flex-none place-items-center rounded-full border border-white/20 bg-white/10 text-lg text-white transition hover:bg-white/20 active:scale-95 disabled:pointer-events-none disabled:opacity-25 sm:grid"
        >
          →
        </button>
      </main>
    </MotionConfig>
  );
}
