"use client";

import { motion } from "framer-motion";
import { type CardProps, dateLabel, fmt, Rise, Shell, WIDE } from "./shared";

export default function CommitsCard({ wrap }: CardProps) {
  const m = wrap.messages;
  const code = wrap.code;
  const word = m.topWord || "ship";
  const size = Math.min(40, 78 / (word.length * 0.72));
  const strip = (m.words.length ? m.words : ["fix", "wip", "update"]).join("  /  ") + "  /  ";
  const diffTotal = code.additions + code.deletions;
  const addPct = diffTotal > 0 ? Math.round((code.additions / diffTotal) * 100) : 50;
  const net = code.additions - code.deletions;
  const fixPct = code.sampled > 0 ? Math.round((m.fixCount / code.sampled) * 100) : 0;
  return (
    <Shell
      bg="#e63946"
      renderIntro={(stage) =>
        stage === 0 ? (
          <div className="flex flex-1 flex-col items-start pt-[12cqw]">
            <motion.div
              initial={{ opacity: 0, rotate: -6, y: 16 }}
              animate={{ opacity: 1, rotate: -2, y: 0 }}
              transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-[2.4cqw] px-[3.6cqw] py-[2cqw] font-mono text-[3cqw] font-bold text-white/90"
            >
              $ git commit -m &quot;...&quot;
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} mt-[5cqw] text-[8.8cqw] font-black leading-[1.06] tracking-[-.025em] text-white`}
            >
              Commit messages
              <br />
              never lie.
            </motion.div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col justify-end pb-[10cqw]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} mb-[6cqw] text-[8.8cqw] font-black leading-[1.06] tracking-[-.025em] text-[#ffc24a]`}
            >
              We read between
              <br />
              <span className="text-white">the lines.</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="-mx-[7cqw] border-y-[.4cqw] border-white bg-[#111] px-[7cqw] py-[2cqw] font-mono text-[3.4cqw] font-bold uppercase tracking-[.16em] text-lime"
            >
              FIX · WIP · REFACTOR · UPDATE · SHIP
            </motion.div>
          </div>
        )
      }
    >
      <Rise i={1} className={`${WIDE} mt-[5cqw] whitespace-nowrap font-black leading-none tracking-[-.04em] text-lime`}>
        <span style={{ fontSize: `${size}cqw` }}>{word}</span>
      </Rise>
      <Rise i={2} className={`${WIDE} mt-[2.5cqw] text-[5.2cqw] font-extrabold leading-tight`}>
        {m.topWordCount
          ? `Your most-used word. ${fmt(m.topWordCount)} ${m.topWordCount === 1 ? "commit" : "commits"} used it.`
          : "No public commit messages found."}
      </Rise>
      {m.standout && (
        <>
          <Rise i={3} className="mt-[5cqw] font-mono text-[3cqw] text-white/90">Your most honest commit</Rise>
          <Rise i={4}>
            <div className="mt-[2.2cqw] rounded-[3cqw] border-[.45cqw] border-[#111] bg-lime px-[4cqw] py-[3.2cqw] text-[#111] shadow-[.8cqw_.8cqw_0_#111]">
              <div className="break-words font-mono text-[4.4cqw] font-extrabold leading-[1.3]">“{m.standout.text}”</div>
              <div className="mt-[1.8cqw] font-mono text-[2.9cqw] font-bold text-[#111]/75">{dateLabel(m.standout.date)} · {m.standout.repo.split("/")[1]}</div>
            </div>
          </Rise>
        </>
      )}
      {code.sampled > 0 && (
        <Rise i={5} className="mt-[4.5cqw]">
          <div className="rounded-[3cqw] border-[.45cqw] border-[#111] bg-lime px-[4cqw] py-[3.4cqw] text-[#111] shadow-[.8cqw_.8cqw_0_#111]">
            <div className="flex items-center justify-between gap-[2cqw] font-mono text-[2.3cqw] font-extrabold uppercase tracking-[.1em] text-[#111]/75">
              <span>Code footprint</span>
              <span>{fmt(code.sampled)} commits sampled</span>
            </div>
            <div className="mt-[2.2cqw] divide-y divide-[#111]/20">
              {[
                { label: "Added", value: `+${fmt(code.additions)}` },
                { label: "Deleted", value: `-${fmt(code.deletions)}` },
                { label: "Fixes", value: fmt(m.fixCount) },
              ].map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-[2cqw] py-[1.8cqw]">
                  <span className="font-mono text-[2.5cqw] font-extrabold uppercase tracking-[.1em] text-[#111]/75">
                    {row.label}
                  </span>
                  <span className={`${WIDE} text-[5cqw] font-black leading-none text-[#111]`}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-[2.4cqw] flex h-[1.6cqw] w-full overflow-hidden rounded-full border border-[#111]/25 bg-[#111]/15">
              <motion.div
                className="h-full bg-[#111]"
                initial={{ width: 0 }}
                animate={{ width: `${addPct}%` }}
                transition={{ delay: 0.45, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="h-full flex-1 bg-[#111]/20" />
            </div>
            <div className="mt-[2cqw] flex items-center justify-between font-mono text-[2.6cqw] font-bold text-[#111]/85">
              <span>Net {net >= 0 ? "+" : "-"}{fmt(Math.abs(net))} {Math.abs(net) === 1 ? "line" : "lines"}</span>
              <span>{fixPct}% fix commits</span>
            </div>
          </div>
        </Rise>
      )}
      <div className="absolute inset-x-0 bottom-[5cqw] overflow-hidden border-y-[.45cqw] border-[#111] bg-lime">
        <div className="marquee flex w-max whitespace-pre py-[1.4cqw] font-mono text-[3.6cqw] font-extrabold text-[#111]">
          <span>{strip}{strip}</span><span>{strip}{strip}</span>
        </div>
      </div>
    </Shell>
  );
}
