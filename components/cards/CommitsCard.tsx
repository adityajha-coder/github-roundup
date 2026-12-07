"use client";

import { motion } from "framer-motion";
import { type CardProps, dateLabel, fmt, Rise, Shell, WIDE } from "./shared";

export default function CommitsCard({ wrap }: CardProps) {
  const m = wrap.messages;
  const word = m.topWord || "ship";
  const size = Math.min(40, 78 / (word.length * 0.72));
  const strip = (m.words.length ? m.words : ["fix", "wip", "update"]).join("  /  ") + "  /  ";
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
      <Rise i={1} className={`${WIDE} mt-[8cqw] whitespace-nowrap font-black leading-none tracking-[-.04em] text-lime`}>
        <span style={{ fontSize: `${size}cqw` }}>{word}</span>
      </Rise>
      <Rise i={2} className={`${WIDE} mt-[3cqw] text-[5.4cqw] font-extrabold leading-tight`}>
        {m.topWordCount ? `Your most-used word. ${fmt(m.topWordCount)} commits used it.` : "No public commit messages found."}
      </Rise>
      {m.standout && (
        <>
          <Rise i={3} className="mt-[7cqw] font-mono text-[3.2cqw] text-white/85">Your most honest commit</Rise>
          <Rise i={4}>
            <div className="glass mt-[3cqw] rounded-[3cqw] px-[4cqw] py-[3.5cqw]">
              <div className="break-words font-mono text-[4.6cqw] font-bold leading-[1.3]">“{m.standout.text}”</div>
              <div className="mt-[2cqw] font-mono text-[3cqw] text-white/80">{dateLabel(m.standout.date)} · {m.standout.repo.split("/")[1]}</div>
            </div>
          </Rise>
        </>
      )}
      <div className="absolute inset-x-0 bottom-[5cqw] overflow-hidden">
        <div className="marquee flex w-max whitespace-pre border-y-[.4cqw] border-white/85 py-[1.4cqw] font-mono text-[3.6cqw] font-bold text-white">
          <span>{strip}{strip}</span><span>{strip}{strip}</span>
        </div>
      </div>
    </Shell>
  );
}
