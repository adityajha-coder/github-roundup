"use client";

import { motion } from "framer-motion";
import { type CardProps, fmt, H, hour, Mascot, Rise, Shell, WIDE } from "./shared";

export default function TwinCard({ wrap }: CardProps) {
  const t = wrap.twins[0];
  const others = wrap.twins.slice(1);
  const rows: [string, string, string][] = [
    ["Peak hour", wrap.hasHours ? hour(wrap.peakHour) : "n/a", hour(t.peakHour)],
    ["Top language", wrap.languages[0]?.name ?? "n/a", t.topLang],
    ["Commits", fmt(wrap.totals.commits), fmt(t.commits)],
    ["Streak", `${wrap.streak.longest}d`, `${t.streak}d`],
  ];
  const chip = ["#c6ff3a", "#ff4fa3", "#5ff0d0"];
  return (
    <Shell
      bg="#0088cc"
      renderIntro={(stage) =>
        stage === 0 ? (
          <div className="flex flex-1 flex-col justify-between py-[12cqw]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`${WIDE} text-[8.4cqw] font-extrabold leading-[1.08] tracking-[-.025em] text-white`}
            >
              Somewhere
              <br />
              out there...
            </motion.div>
            <div className="flex items-center justify-between px-[4cqw]">
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="glass grid h-[22cqw] w-[22cqw] place-items-center rounded-full font-mono text-[3cqw] font-bold text-white"
              >
                YOU
              </motion.div>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.15, duration: 0.4 }}
                className="h-[.5cqw] flex-1 border-t-[.5cqw] border-dashed border-white/50 mx-[3cqw]"
              />
              <motion.div
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="glass grid h-[22cqw] w-[22cqw] place-items-center rounded-full font-mono text-[5cqw] font-bold text-[#5ff0d0]"
              >
                ?
              </motion.div>
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-end justify-end pb-[12cqw] text-right">
            <motion.div
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.34 }}
              className="mb-[4cqw] rounded-full border-[.45cqw] border-[#111] bg-[#ff4fa3] px-[3.6cqw] py-[1.2cqw] font-mono text-[2.8cqw] font-black uppercase tracking-[.12em] text-[#111] shadow-[.7cqw_.7cqw_0_#111]"
            >
              Match Found
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.4 }}
              className={`${WIDE} text-[8.6cqw] font-black leading-[1.08] tracking-[-.025em] text-[#5ff0d0]`}
            >
              Someone codes
              <br />
              <span className="text-white">just like you.</span>
            </motion.div>
          </div>
        )
      }
    >
      <Rise i={1}><H className="mt-[2cqw]">We found your coding twin.</H></Rise>
      <Rise i={2}>
        <div className="mt-[5cqw] flex items-center justify-between">
          {[{ k: wrap.persona.mascot, h: `@${wrap.login}`, tag: "YOU" }, null, { k: t.mascot, h: `@${t.handle}`, tag: "TWIN" }].map((x, i) =>
            x ? (
              <div key={i} className="glass relative flex w-[32cqw] flex-col items-center overflow-hidden rounded-[3.2cqw] py-[3cqw] pl-[3cqw] pr-[8cqw]">
                <div className="stripe">{x.tag}</div>
                <Mascot k={x.k} size="16cqw" />
                <b className="mt-[2cqw] max-w-full truncate font-mono text-[2.6cqw]">{x.h}</b>
              </div>
            ) : (
              <div key={i} className={`${WIDE} -rotate-6 text-[9cqw] font-black leading-none text-lime`}>{t.match}<small className="text-[5cqw]">%</small></div>
            )
          )}
        </div>
      </Rise>
      <Rise i={3}>
        <div className="glass mt-[4cqw] rounded-[3cqw] px-[4cqw] pb-[2cqw] pt-[3cqw]">
          <div className="grid grid-cols-[1fr_auto_auto] gap-[3cqw] font-mono text-[2.6cqw] font-bold uppercase text-white/70">
            <span /><span className="min-w-[15cqw] text-right">You</span><span className="min-w-[15cqw] text-right">Twin</span>
          </div>
          {rows.map(([l, a, b]) => (
            <div key={l} className="mt-[2cqw] grid grid-cols-[1fr_auto_auto] gap-[3cqw] border-t-[.3cqw] border-white/20 pt-[2cqw] font-mono text-[2.6cqw] uppercase text-white/75">
              <span>{l}</span>
              <b className={`min-w-[15cqw] text-right text-[3cqw] ${a === b ? "text-lime" : "text-white"}`}>{a}</b>
              <b className={`min-w-[15cqw] text-right text-[3cqw] ${a === b ? "text-lime" : "text-white"}`}>{b}</b>
            </div>
          ))}
        </div>
      </Rise>
      <Rise i={4} className="mt-[4cqw] flex flex-wrap items-center gap-[2cqw] font-mono text-[2.8cqw]">
        <em className="not-italic">Shared:</em>
        {t.shared.length ? t.shared.map((s, i) => (
          <span key={s} className="rounded-full px-[3cqw] py-[1.6cqw] font-bold text-[#111] shadow-[.5cqw_.5cqw_0_#111]" style={{ background: chip[i % 3] }}>{s}</span>
        )) : <span>no shared languages yet</span>}
      </Rise>
      <Rise i={5} className="mt-[3cqw] font-mono text-[2.8cqw] leading-relaxed text-white/80">
        Also close: {others.map((o) => `@${o.handle} ${o.match}%`).join(" · ")}
        <div className="mt-[1.5cqw] text-[2.4cqw] text-white/50">Sample pool of made-up profiles. Real twins need opted-in users.</div>
      </Rise>
    </Shell>
  );
}
