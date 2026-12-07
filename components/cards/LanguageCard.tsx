"use client";

import { motion } from "framer-motion";
import { type CardProps, fmt, Rise, Shell, WIDE } from "./shared";

const ACCENTS = ["#ff4fa3", "#5ff0d0", "#ffb400", "#ff8a6b"];

export default function LanguageCard({ wrap }: CardProps) {
  const L = wrap.languages;
  const top = L[0] ?? { name: "No data", share: 0, commits: 0 };
  const rest = L.slice(1, 5);
  const repos = wrap.repos.filter((r) => r.language === top.name).length;
  const mx = Math.max(1, top.share);
  const nameSize = Math.min(12.5, 72 / (Math.max(1, top.name.length) * 0.72));
  const barPalette = ["#c6ff3a", ...ACCENTS];

  return (
    <Shell
      bg="#5b21b6"
      renderIntro={(stage) =>
        stage === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[1.6cqw] border border-white/20 bg-black/35 px-[3.2cqw] py-[1.4cqw] font-mono text-[2.8cqw] font-bold text-[#5ff0d0]"
            >
              ~/git $ detect-lang
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} mt-[4cqw] text-[8.2cqw] font-extrabold leading-[1.08] tracking-[-.025em] text-white`}
            >
              You spoke a few
              <br />
              languages this year.
            </motion.div>
            <div className="mt-[5cqw] flex gap-[2.2cqw] font-mono text-[3cqw] font-bold">
              {[
                ["{ }", "#ff4fa3"],
                ["< />", "#5ff0d0"],
                ["fn()", "#ffb400"],
                ["=>", "#ff8a6b"],
              ].map(([tok, col], i) => (
                <motion.span
                  key={tok}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-[1.4cqw] border border-white/15 bg-white/10 px-[2.6cqw] py-[1.2cqw]"
                  style={{ color: col }}
                >
                  {tok}
                </motion.span>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-start justify-center">
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} holotxt text-[10cqw] font-black leading-[1.06] tracking-[-.03em]`}
            >
              But one ran
              <br />
              the whole show.
            </motion.div>
          </div>
        )
      }
    >
      <Rise i={0} className="mt-[4.5cqw] self-center">
        <div className="border-[.45cqw] border-[#111] bg-white px-[5.4cqw] py-[1.8cqw] text-center font-mono text-[3.8cqw] font-extrabold uppercase leading-[1.2] tracking-[.12em] text-[#111] shadow-[.8cqw_.8cqw_0_#111]">
          Your Top 5
          <br />
          Languages
        </div>
      </Rise>

      <Rise i={1} className="mt-[5.5cqw] flex items-center justify-between gap-[2cqw]">
        <span className="font-mono text-[2.6cqw] font-bold uppercase tracking-[.14em] text-white/80">
          #01 Top Language
        </span>
        <span className="rounded-full border-[.35cqw] border-[#111] bg-lime px-[2.6cqw] py-[.7cqw] font-mono text-[2.5cqw] font-extrabold text-[#111]">
          {top.share}% OF COMMITS
        </span>
      </Rise>

      <Rise i={2} className="mt-[2.2cqw]">
        <div
          className={`${WIDE} holotxt whitespace-nowrap font-black leading-[1.04] tracking-[-.03em]`}
          style={{ fontSize: `${nameSize}cqw` }}
        >
          {top.name}
        </div>
      </Rise>

      <Rise i={3} className="mt-[4cqw]">
        <div className="h-[3.8cqw] w-full overflow-hidden rounded-[1.4cqw] border-[.45cqw] border-[#111] bg-black/30 shadow-[.6cqw_.6cqw_0_#111]">
          {L.length > 0 ? (() => {
            const top5 = L.slice(0, 5);
            const weights = top5.map((lang) => Math.max(3, lang.share));
            const totalW = weights.reduce((a, b) => a + b, 0) || 1;
            return (
              <motion.div
                className="flex h-full w-full origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.25, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {top5.map((lang, idx) => (
                  <div
                    key={lang.name}
                    className="h-full border-r-[.35cqw] border-[#111] last:border-r-0"
                    style={{
                      width: `${(weights[idx] / totalW) * 100}%`,
                      background: barPalette[idx % barPalette.length],
                    }}
                  />
                ))}
              </motion.div>
            );
          })() : (
            <div className="h-full w-full bg-white/15" />
          )}
        </div>
      </Rise>

      <Rise i={4} className="mt-[3.8cqw] grid grid-cols-3 gap-[2cqw]">
        {[
          { label: "Share", value: `${top.share}%` },
          { label: "Commits", value: fmt(top.commits) },
          { label: "Top repos", value: String(repos) },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-[2.6cqw] border-[.45cqw] border-[#111] bg-lime px-[3cqw] py-[2.4cqw] text-[#111] shadow-[.6cqw_.6cqw_0_#111]"
          >
            <div className="font-mono text-[2.2cqw] font-extrabold uppercase tracking-[.1em] text-[#111]/75">
              {stat.label}
            </div>
            <div className={`${WIDE} mt-[1.2cqw] text-[5.4cqw] font-black leading-none text-[#111]`}>
              {stat.value}
            </div>
          </div>
        ))}
      </Rise>

      {rest.length > 0 && (
        <Rise i={5} className="mt-[4.2cqw] rounded-[3.2cqw] border-[.45cqw] border-[#111] bg-lime px-[3.8cqw] py-[1cqw] text-[#111] shadow-[.8cqw_.8cqw_0_#111]">
          <div className="divide-y divide-[#111]/20">
            {rest.map((l, i) => {
              const color = ACCENTS[i % ACCENTS.length];
              return (
                <div key={l.name} className="py-[2.6cqw]">
                  <div className="flex items-baseline justify-between gap-[2cqw]">
                    <div className="flex min-w-0 items-center gap-[2.2cqw]">
                      <span
                        className="h-[2.2cqw] w-[2.2cqw] flex-none rounded-[.6cqw] border-[.25cqw] border-[#111]"
                        style={{ background: color }}
                      />
                      <span className="font-mono text-[2.6cqw] font-bold text-[#111]/65">0{i + 2}</span>
                      <span className={`${WIDE} truncate text-[4.2cqw] font-extrabold text-[#111]`}>
                        {l.name}
                      </span>
                    </div>
                    <div className="flex flex-none items-baseline gap-[2cqw] font-mono">
                      <span className="text-[2.5cqw] font-bold text-[#111]/65">{fmt(l.commits)}</span>
                      <span className="text-[3.4cqw] font-extrabold text-[#111]">{l.share}%</span>
                    </div>
                  </div>
                  <div className="mt-[1.6cqw] h-[1.2cqw] w-full overflow-hidden rounded-full border border-[#111]/25 bg-[#111]/15">
                    <motion.div
                      className="h-full rounded-full bg-[#111]"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(4, (l.share / mx) * 100)}%` }}
                      transition={{ delay: 0.45 + i * 0.08, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Rise>
      )}

      <Rise i={6} className="mt-auto pt-[3cqw] font-mono text-[3cqw] text-white/85">
        {rest[0]
          ? `${rest[0].name} is your runner-up at ${rest[0].share}%.`
          : L.length > 0
            ? `All in on ${top.name} this year.`
            : "No language data found in public commits."}
      </Rise>
    </Shell>
  );
}
