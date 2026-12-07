"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { type CardProps, fmt, MON, Rise, Shell, WIDE } from "./shared";

function MonthTicker() {
  const [mIdx, setMIdx] = useState(0);

  useEffect(() => {
    if (mIdx >= 11) return;
    const id = window.setTimeout(() => setMIdx((i) => Math.min(11, i + 1)), 135);
    return () => window.clearTimeout(id);
  }, [mIdx]);

  const q = Math.floor(mIdx / 3) + 1;

  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <div className="mb-[3.5cqw] flex items-center gap-[2cqw] font-mono text-[2.8cqw] font-extrabold uppercase tracking-[.12em]">
        <span className="border-[.4cqw] border-[#111] bg-white px-[2.6cqw] py-[.7cqw] text-[#111] shadow-[.5cqw_.5cqw_0_#111]">
          Q{q}
        </span>
        <span className="text-[#111]/75 tabular-nums">
          {String(mIdx + 1).padStart(2, "0")} / 12
        </span>
      </div>

      <div className="relative flex h-[22cqw] w-full items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={mIdx}
            initial={{ opacity: 0, y: "60%", scale: 0.85 }}
            animate={{ opacity: 1, y: "0%", scale: 1 }}
            exit={{ opacity: 0, y: "-65%", scale: 1.08 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className={`${WIDE} absolute text-[20cqw] font-black leading-none tracking-[-.04em] text-[#0b48d9]`}
          >
            {MON[mIdx].toUpperCase()}
          </motion.div>
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`${WIDE} mt-[4cqw] text-[6.6cqw] font-extrabold leading-[1.12] tracking-[-.02em] text-[#111]`}
      >
        Four seasons.
        <br />
        One year in motion.
      </motion.div>
    </div>
  );
}

const Q_META = [
  { id: "Q1", span: "JAN – MAR", idx: [0, 1, 2] },
  { id: "Q2", span: "APR – JUN", idx: [3, 4, 5] },
  { id: "Q3", span: "JUL – SEP", idx: [6, 7, 8] },
  { id: "Q4", span: "OCT – DEC", idx: [9, 10, 11] },
] as const;

export default function QuartersCard({ wrap }: CardProps) {
  const m = wrap.months;
  const rawQuarters = Q_META.map((q) => {
    const vals = q.idx.map((i) => m[i] ?? 0);
    const count = vals.reduce((a, b) => a + b, 0);
    return { ...q, vals, count };
  });
  const total = rawQuarters.reduce((a, q) => a + q.count, 0);
  const mxQ = Math.max(1, ...rawQuarters.map((q) => q.count));
  const mxM = Math.max(1, ...m);
  const peakIdx = rawQuarters.findIndex((q) => q.count === mxQ);
  const peak = rawQuarters[peakIdx >= 0 ? peakIdx : 0];
  const quarters = rawQuarters.map((q) => ({
    ...q,
    share: total > 0 ? Math.round((q.count / total) * 100) : 0,
  }));

  const h1 = rawQuarters[0].count + rawQuarters[1].count;
  const h2 = rawQuarters[2].count + rawQuarters[3].count;
  const paceContent =
    total === 0 ? (
      "Every quiet stretch sets up the next push."
    ) : h2 > h1 * 1.15 ? (
      <>
        Stronger finish: <b className="font-black text-[#0b48d9]">H2 ({fmt(h2)})</b> beat{" "}
        <b className="font-black text-[#111]">H1 ({fmt(h1)})</b>.
      </>
    ) : h1 > h2 * 1.15 ? (
      <>
        Fast start: <b className="font-black text-[#0b48d9]">H1 ({fmt(h1)})</b> led{" "}
        <b className="font-black text-[#111]">H2 ({fmt(h2)})</b>.
      </>
    ) : (
      <>
        Steady pace across both halves (
        <b className="font-black text-[#0b48d9]">{fmt(h1)}</b> vs{" "}
        <b className="font-black text-[#0b48d9]">{fmt(h2)}</b>).
      </>
    );

  return (
    <Shell
      bg="#b0e0e6"
      renderIntro={(stage) =>
        stage === 0 ? (
          <MonthTicker />
        ) : (
          <div className="flex flex-1 flex-col items-start justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 1.14, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="mb-[4.5cqw] border-[.45cqw] border-[#111] bg-lime px-[3.6cqw] py-[1.2cqw] font-mono text-[2.8cqw] font-black uppercase tracking-[.12em] text-[#111] shadow-[.8cqw_.8cqw_0_#111]"
            >
              Peak Season
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} text-[8.4cqw] font-black leading-[1.08] tracking-[-.025em] text-[#111]`}
            >
              {total > 0 ? (
                <>
                  One quarter carried
                  <br />
                  the momentum.
                </>
              ) : (
                <>
                  Let&apos;s see how your
                  <br />
                  year unfolded.
                </>
              )}
            </motion.div>
          </div>
        )
      }
    >
      <Rise i={1} className="mt-[3cqw]">
        {total > 0 ? (
          <>
            <div className="relative ml-[1.5cqw] inline-block px-[3.6cqw] pt-[1.2cqw] pb-[2.6cqw]">
              <span
                aria-hidden
                className="absolute inset-0 -rotate-[2deg] -skew-x-[14deg] bg-lime"
              />
              <span className="relative block font-serif text-[17cqw] font-black italic leading-[.9] tracking-[-.04em] text-[#111]">
                {peak.id}
              </span>
            </div>
            <div className="mt-[1.2cqw] font-serif text-[9.8cqw] font-bold italic leading-[1.04] tracking-[-.02em] text-[#111]">
              was your peak.
            </div>
          </>
        ) : (
          <div className="font-serif text-[10.5cqw] font-black italic leading-[1.04] tracking-[-.02em] text-[#111]">
            Quiet across
            <br />
            <span className="text-[#0b48d9]">all four.</span>
          </div>
        )}
      </Rise>

      {total > 0 && (
        <Rise i={2} className="mt-[3.8cqw] flex items-center gap-[5cqw]">
          <div>
            <div className={`${WIDE} text-[10.2cqw] font-black leading-none tracking-[-.04em] text-[#111]`}>
              {fmt(peak.count)}
            </div>
            <div className="mt-[1.2cqw] font-mono text-[2.3cqw] font-bold uppercase tracking-[.14em] text-[#111]/70">
              {peak.count === 1 ? "Contribution" : "Contributions"}
            </div>
          </div>

          <span aria-hidden className="h-[11.5cqw] w-[.3cqw] bg-[#111]/25" />

          <div>
            <div className={`${WIDE} text-[10.2cqw] font-black leading-none tracking-[-.04em] text-[#0b48d9]`}>
              {quarters[peakIdx]?.share ?? 0}%
            </div>
            <div className="mt-[1.2cqw] font-mono text-[2.3cqw] font-bold uppercase tracking-[.14em] text-[#111]/70">
              Of your year
            </div>
          </div>
        </Rise>
      )}

      <Rise i={3} className="mt-[3.2cqw]">
        {quarters.map((q, idx) => {
          const isPeak = total > 0 && idx === peakIdx;
          const qMax = Math.max(...q.vals);
          const qPeakOffset = q.vals.indexOf(qMax);
          const qPeakMonth = MON[q.idx[qPeakOffset >= 0 ? qPeakOffset : 0]];
          return (
            <div key={q.id}>
              {idx > 0 && <div aria-hidden className="h-[.22cqw] w-full bg-[#111]/15" />}
              <div
                className={`relative grid grid-cols-[17cqw_1fr_27cqw] items-center gap-[1.8cqw] px-[2.4cqw] py-[2.5cqw] ${
                  isPeak ? "bg-[#0b48d9]/10" : ""
                }`}
              >
                {isPeak && (
                  <span aria-hidden className="absolute inset-y-0 left-0 w-[.85cqw] bg-[#0b48d9]" />
                )}
                <div>
                  <div className={`${WIDE} text-[5.8cqw] font-black leading-none text-[#111]`}>
                    {q.id}
                  </div>
                  {isPeak ? (
                    <span className="mt-[1cqw] inline-block rounded-[.75cqw] bg-[#0b48d9] px-[1.5cqw] py-[.3cqw] font-mono text-[1.85cqw] font-black uppercase tracking-[.06em] text-white">
                      BEST Q
                    </span>
                  ) : (
                    <div className="mt-[1cqw] whitespace-nowrap font-mono text-[1.85cqw] font-bold uppercase tracking-[.03em] text-[#111]/65">
                      {q.span}
                    </div>
                  )}
                </div>

                <div className="min-w-0 border-l-[.22cqw] border-[#111]/20 pl-[2.4cqw]">
                  <div className={`${WIDE} text-[5.8cqw] font-black leading-none tracking-[-.03em] text-[#111]`}>
                    {fmt(q.count)}
                  </div>
                  <div className="mt-[1cqw] whitespace-nowrap font-mono text-[2.2cqw] font-semibold text-[#111]/75">
                    {q.count > 0 ? `Peak: ${qPeakMonth} (${fmt(qMax)})` : "No activity"}
                  </div>
                </div>

                <div>
                  <div className="flex h-[6.2cqw] items-end gap-[.9cqw]">
                    {q.vals.map((v, k) => {
                      const isMonthPeak = q.count > 0 && k === qPeakOffset;
                      return (
                        <motion.div
                          key={k}
                          className="flex-1 origin-bottom rounded-t-[.65cqw]"
                          style={{
                            height: `${Math.max(15, (v / mxM) * 100)}%`,
                            background: isMonthPeak
                              ? "#0b48d9"
                              : v > 0
                                ? "rgba(11, 72, 217, 0.25)"
                                : "rgba(17, 17, 17, 0.12)",
                          }}
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ delay: 0.3 + idx * 0.08 + k * 0.04, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        />
                      );
                    })}
                  </div>
                  <div className="mt-[.8cqw] grid grid-cols-3 gap-[.9cqw] text-center font-mono text-[1.85cqw] font-bold uppercase">
                    {q.idx.map((mIdx, k) => {
                      const isMonthPeak = q.count > 0 && k === qPeakOffset;
                      return (
                        <span
                          key={mIdx}
                          className={isMonthPeak ? "font-black text-[#0b48d9]" : "text-[#111]/65"}
                        >
                          {MON[mIdx]}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </Rise>

      <Rise i={5} className="mt-auto pt-[2.5cqw] flex items-center gap-[3.2cqw]">
        <span aria-hidden className="h-[9.5cqw] w-[1.2cqw] shrink-0 rotate-[18deg] bg-[#0b48d9]" />
        <p className="text-[3.5cqw] font-semibold leading-[1.3] text-[#111]">
          {paceContent}
        </p>
      </Rise>
    </Shell>
  );
}

