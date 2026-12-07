"use client";

import { motion } from "framer-motion";
import { type CardProps, fmt, Pill, Rise, Shell, WIDE } from "./shared";

export default function LanguageCard({ wrap }: CardProps) {
  const L = wrap.languages;
  const top = L[0] ?? { name: "No data", share: 0, commits: 0 };
  const rest = L.slice(1, 5);
  const repos = wrap.repos.filter((r) => r.language === top.name).length;
  const colors = ["#ff8a6b", "#5ff0d0", "#ffc24a", "#ff4fa3"];
  const mx = Math.max(1, top.share);
  const nameSize = Math.min(10.5, 70 / (top.name.length * 0.66));
  return (
    <Shell bg="#3cd155">
      <Pill color="#111111">04 / Language of the year</Pill>
      <Rise i={1}>
        <div className="glass mt-[5cqw] rounded-[3.6cqw] p-[4cqw]">
          <div className={`${WIDE} holotxt whitespace-nowrap font-black leading-[1.05] tracking-[-.02em]`} style={{ fontSize: `${nameSize}cqw` }}>{top.name}</div>
          <div className="mt-[3cqw] flex items-center gap-[4cqw]">
            <div className="relative h-[24cqw] w-[24cqw] flex-none">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="12" />
                <motion.circle
                  cx="50" cy="50" r="40" fill="none" stroke="#c6ff3a" strokeWidth="12" strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                  pathLength={1}
                  strokeDasharray={1}
                  initial={{ strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 1 - top.share / 100 }}
                  transition={{ delay: 0.4, duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
                />
              </svg>
              <b className={`${WIDE} absolute inset-0 grid place-items-center text-[6cqw] font-black`}>{top.share}%</b>
            </div>
            <div className="flex gap-[4cqw]">
              {[[fmt(top.commits), "commits"], [String(repos), "repos"]].map(([b, s]) => (
                <div key={s}>
                  <b className={`${WIDE} block text-[5.6cqw] font-black leading-none`}>{b}</b>
                  <span className="mt-[1.5cqw] block font-mono text-[2.4cqw] uppercase tracking-[.08em] text-white/75">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Rise>
      <div className="mt-[3cqw] grid gap-[2cqw]">
        {rest.map((l, i) => (
          <Rise key={l.name} i={i + 3}>
            <div className="glass relative grid grid-cols-[7cqw_1fr_auto] items-center gap-[2cqw] overflow-hidden rounded-[3cqw] px-[3.4cqw] py-[2.4cqw]">
              <motion.i
                className="absolute inset-y-0 left-0 -z-10 opacity-[.34]"
                style={{ background: colors[i] }}
                initial={{ width: 0 }}
                animate={{ width: `${(l.share / mx) * 100}%` }}
                transition={{ delay: 0.5 + i * 0.09, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              />
              <span className="font-mono text-[3cqw] font-bold" style={{ color: colors[i] }}>0{i + 2}</span>
              <span className={`${WIDE} text-[4.4cqw] font-extrabold`}>{l.name}</span>
              <span className="font-mono text-[3.4cqw] font-bold">{l.share}%</span>
            </div>
          </Rise>
        ))}
      </div>
      {rest[0] && <Rise i={8} className="mt-[4cqw] font-mono text-[3.2cqw] font-bold leading-relaxed text-[#111]/85">{rest[0].name} is your runner-up at {rest[0].share}%.</Rise>}
    </Shell>
  );
}
