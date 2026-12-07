"use client";

import { ReactNode, useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import type { Mascot as MascotKey, Wrap } from "@/lib/types";
import { EMOJI } from "@/lib/mascots";

export type CardProps = { wrap: Wrap; onReplay: () => void };

export const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const fmt = (n: number) => n.toLocaleString("en-US");
export const hour = (h: number) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
export const dateLabel = (s: string) => `${MON[+s.slice(5, 7) - 1]} ${+s.slice(8, 10)}`;
export const WIDE = "font-wide [font-stretch:125%]";

const INTRO_BEAT_MS = 1900;

export function Shell({
  bg = "#0b0708",
  holo = false,
  renderIntro,
  children,
}: {
  bg?: string;
  holo?: boolean;
  renderIntro?: (stage: 0 | 1) => ReactNode;
  children: ReactNode;
}) {
  const [prevBg, setPrevBg] = useState(bg);
  const reduce = useReducedMotion();
  const hasIntro = Boolean(renderIntro) && !reduce;
  const [stage, setStage] = useState<0 | 1 | 2>(hasIntro ? 0 : 2);

  useEffect(() => {
    if (!hasIntro) {
      setStage(2);
      return;
    }
    setStage(0);
    const t1 = window.setTimeout(() => setStage(1), INTRO_BEAT_MS);
    const t2 = window.setTimeout(() => setStage(2), INTRO_BEAT_MS * 2);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [hasIntro]);

  return (
    <section className="absolute inset-0 overflow-hidden" style={{ background: prevBg }}>
      {bg !== prevBg && (
        <motion.div
          key={bg}
          className="pointer-events-none absolute -left-[215cqw] -top-[215cqw] h-[430cqw] w-[430cqw] rounded-full will-change-transform"
          style={{ background: bg }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={() => setPrevBg(bg)}
        />
      )}
      {holo && (
        <>
          <i className="holo absolute" style={{ left: "-35cqw", top: "108cqw", width: "100cqw", height: "100cqw" }} />
          <i className="holo absolute" style={{ left: "58cqw", top: "128cqw", width: "60cqw", height: "60cqw" }} />
        </>
      )}
      <i className="grain pointer-events-none absolute inset-0" />
      <div className="relative z-10 flex h-full flex-col px-[7cqw] pb-[7cqw] pt-[11cqw]">
        <AnimatePresence mode="wait">
          {stage < 2 && renderIntro ? (
            <motion.div
              key={`beat-${stage}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col"
            >
              {renderIntro(stage === 0 ? 0 : 1)}
            </motion.div>
          ) : (
            <motion.div
              key="card-body"
              initial={hasIntro ? { opacity: 0, y: 20 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col"
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export function Pill({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <div
      className="self-center rounded-full border-[.4cqw] border-white/85 px-[3.6cqw] py-[1.5cqw] font-mono text-[2.7cqw] font-bold uppercase tracking-[.12em] text-white"
      style={color ? { borderColor: color, color } : undefined}
    >
      {children}
    </div>
  );
}

export function H({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`${WIDE} text-balance text-[8cqw] font-extrabold leading-[1.12] tracking-[-.02em] text-white ${className}`}>{children}</div>;
}

export function Rise({ i = 0, className = "", children }: { i?: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.11, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Sticker({ children, className = "", color = "#c6ff3a" }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <div
      className={`absolute z-20 rotate-[8deg] whitespace-nowrap rounded-full px-[3.4cqw] py-[1.8cqw] ${WIDE} text-[3.2cqw] font-black text-[#111] shadow-[.8cqw_.8cqw_0_#111] ${className}`}
      style={{ background: color }}
    >
      {children}
    </div>
  );
}

export function Avatar({ src, login, size, square = false }: { src: string; login: string; size: string; square?: boolean }) {
  return (
    <img
      src={src}
      alt={`@${login}`}
      className={`flex-none border-[.5cqw] border-white/30 object-cover shadow-[0_2cqw_4cqw_rgba(0,0,0,.35)] ${square ? "rounded-[3cqw]" : "rounded-full"}`}
      style={{ width: size, height: size }}
    />
  );
}

export function Mascot({ k, size }: { k: MascotKey; size: string }) {
  // Drop public/mascots/<key>.png and it replaces the emoji automatically. Static on purpose.
  const [ok, setOk] = useState(false);
  return (
    <div
      className="grid aspect-square place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,.38),rgba(255,255,255,.06)_70%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,.35),0_2cqw_4cqw_rgba(0,0,0,.3)]"
      style={{ width: size, fontSize: `calc(${size} * .6)`, lineHeight: 1 }}
    >
      {!ok && <span>{EMOJI[k]}</span>}
      <img
        src={`/mascots/${k}.png`}
        alt=""
        onLoad={() => setOk(true)}
        onError={() => setOk(false)}
        className={ok ? "h-[78%] w-[78%] object-contain" : "hidden"}
      />
    </div>
  );
}

export function Count({ to }: { to: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const c = animate(0, to, { duration: 1.4, ease: [0.2, 0.8, 0.2, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [to]);
  return <>{fmt(v)}</>;
}

export function Tile({
  label,
  value,
  color,
  labelColor,
  tileBg,
  className = "",
  small = false,
  children,
}: {
  label: string;
  value: ReactNode;
  color: string;
  labelColor?: string;
  tileBg?: string;
  className?: string;
  small?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={`glass-clear relative rounded-[3cqw] px-[3cqw] py-[2.4cqw] ${className}`}
      style={tileBg ? { background: tileBg } : undefined}
    >
      <div className="font-mono text-[2.4cqw] font-bold uppercase tracking-[.1em]" style={{ color: labelColor ?? "rgba(255,255,255,0.8)" }}>{label}</div>
      <div className={`${WIDE} mt-[2.2cqw] break-words font-black leading-[1.1] ${small ? "text-[3.9cqw]" : "text-[7cqw]"}`} style={{ color }}>{value}</div>
      {children}
    </div>
  );
}
