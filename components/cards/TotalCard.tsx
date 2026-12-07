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
      <Rise i={1} className={`${WIDE} mt-[13cqw] text-[5.4cqw] font-extrabold text-white`}>You made</Rise>
      <Rise i={2} className={`${WIDE} mt-[3cqw] whitespace-nowrap font-black leading-none tracking-[-.04em] text-lime`}>
        <span style={{ fontSize: `${size}cqw` }}><Count to={t.contributions} /></span>
      </Rise>
      <Rise i={3} className={`${WIDE} mt-[2.5cqw] text-[5.4cqw] font-extrabold text-white`}>
        {t.contributions === 1 ? "contribution." : "contributions."}
      </Rise>
      <Rise i={4} className={`${WIDE} mt-[5cqw] text-[5.4cqw] font-extrabold leading-tight`}>
        {wrap.percentile >= 50 ? `More than ${wrap.percentile}% of developers.` : "Every contribution counts."}
      </Rise>
      <Rise i={5} className="my-auto pt-[5cqw] font-mono text-[4.2cqw]">
        <div className="flex flex-col items-start gap-[2.2cqw]">
          {[
            `${fmt(t.commits)} ${t.commits === 1 ? "commit" : "commits"}`,
            `${fmt(t.prs)} ${t.prs === 1 ? "PR" : "PRs"}`,
            `${fmt(t.reviews)} ${t.reviews === 1 ? "review" : "reviews"}`,
            `${fmt(t.issues)} ${t.issues === 1 ? "issue" : "issues"}`,
          ].map((item) => (
            <span key={item} className="inline-block rounded-[1.8cqw] bg-lime px-[2.4cqw] py-[.8cqw] font-extrabold text-[#111]">
              {item}
            </span>
          ))}
        </div>
      </Rise>
      <Rise i={6} className="mt-auto pt-[3cqw] font-mono text-[2.6cqw] text-white/55">
        Percentile is a rough benchmark.
      </Rise>
    </Shell>
  );
}
