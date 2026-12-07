"use client";

import { motion } from "framer-motion";
import { type CardProps, Count, fmt, Rise, Shell, Sticker, WIDE } from "./shared";

export default function TotalCard({ wrap }: CardProps) {
  const t = wrap.totals;
  const label = fmt(t.contributions);
  const size = Math.min(25, 80 / (label.length * 0.68));
  const low = t.contributions < 20;

  return (
    <Shell
      bg="#323efe"
      renderIntro={(stage) =>
        stage === 0 ? (
          <div className="mt-auto flex flex-col items-start pb-[12cqw] text-left">
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-full border-[.35cqw] border-white/70 px-[3cqw] py-[1cqw] font-mono text-[2.6cqw] font-bold uppercase tracking-[.14em] text-white/90"
            >
              Counting up
            </motion.span>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} mt-[4cqw] text-[8.2cqw] font-extrabold leading-[1.08] tracking-[-.025em] text-white`}
            >
              {low ? "Every big year starts with one commit." : "You did many contributions this year."}
            </motion.div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-start justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 1.16, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} border-[.5cqw] border-[#111] bg-lime px-[4.5cqw] py-[3cqw] text-[9.4cqw] font-black leading-[1.04] tracking-[-.03em] text-[#111] shadow-[1.2cqw_1.2cqw_0_#111]`}
            >
              {low ? "Let's count what you built." : "This year was fire."}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-[4cqw] font-mono text-[3.4cqw] font-bold tracking-[.2em] text-white/80"
            >
              + + + + +
            </motion.div>
          </div>
        )
      }
    >
      <Sticker className="right-[6cqw] top-[14cqw]">TOP {Math.max(1, 100 - wrap.percentile)}%</Sticker>
      <Rise i={1} className={`${WIDE} mt-[12cqw] text-[5.4cqw] font-extrabold text-white`}>You made</Rise>
      <Rise i={2} className={`${WIDE} mt-[3cqw] whitespace-nowrap font-black leading-none tracking-[-.04em] text-lime`}>
        <span style={{ fontSize: `${size}cqw` }}><Count to={t.contributions} /></span>
      </Rise>
      <Rise i={3} className={`${WIDE} mt-[2cqw] text-[5.4cqw] font-extrabold text-white`}>contributions.</Rise>
      <Rise i={4} className={`${WIDE} mt-[3cqw] text-[5.4cqw] font-extrabold leading-tight`}>
        {wrap.percentile >= 50 ? `More than ${wrap.percentile}% of developers.` : "Every contribution counts."}
      </Rise>
      <Rise i={5} className="mt-[3cqw] font-mono text-[3.2cqw] leading-relaxed text-white/85">
        {fmt(t.commits)} commits · {fmt(t.prs)} PRs<br />{fmt(t.reviews)} reviews · {fmt(t.issues)} issues
        <div className="mt-[2cqw] text-[2.6cqw] text-white/50">Percentile is a rough benchmark.</div>
      </Rise>
    </Shell>
  );
}
