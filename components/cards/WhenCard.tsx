"use client";

import { motion } from "framer-motion";
import { type CardProps, DAY, fmt, hour, Rise, Shell, Sticker, WIDE } from "./shared";

export default function WhenCard({ wrap }: CardProps) {
  const mxH = Math.max(1, ...wrap.hours);
  const wd = wrap.weekdays;
  const topDay = wd.indexOf(Math.max(...wd));
  const mxD = Math.max(1, ...wd);
  const sum = wrap.hours.reduce((a, b) => a + b, 0) || 1;
  const night = [22, 23, 0, 1, 2, 3, 4].reduce((a, h) => a + wrap.hours[h], 0) / sum;
  const isNight = wrap.hasHours && (night > 0.35 || wrap.peakHour >= 22 || wrap.peakHour < 5);
  const line = !wrap.hasHours
    ? "Not enough public commits to find your hours."
    : isNight ? "Night coder, confirmed."
    : wrap.peakHour < 12 ? "Early bird, confirmed."
    : wrap.peakHour < 17 ? "Afternoon shipper, confirmed."
    : "Evening shipper, confirmed.";
  const weekend = Math.round(wrap.weekendShare * 100);
  return (
    <Shell
      bg="#0b635c"
      renderIntro={(stage) =>
        stage === 0 ? (
          <div className="flex flex-1 flex-col items-end pt-[10cqw] text-right">
            <motion.span
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-full border-[.35cqw] border-[#5ff0d0]/70 px-[3cqw] py-[1cqw] font-mono text-[2.6cqw] font-bold tracking-[.12em] text-[#5ff0d0]"
            >
              00:00 — 23:59 UTC
            </motion.span>
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} mt-[4cqw] text-[8.4cqw] font-extrabold leading-[1.08] tracking-[-.025em] text-white`}
            >
              Everyone has
              <br />
              their golden hour.
            </motion.div>
          </div>
        ) : (
          <div className="mt-auto flex flex-col items-start pb-[12cqw] text-left">
            <div className="mb-[5cqw] flex h-[14cqw] items-end gap-[1.4cqw]">
              {[32, 60, 48, 88, 100, 70, 45, 76].map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0.15, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ delay: i * 0.055, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="w-[3.2cqw] origin-bottom rounded-t-[.8cqw]"
                  style={{ height: `${h}%`, background: i === 4 ? "#c6ff3a" : "#5ff0d0" }}
                />
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} text-[8.4cqw] font-black leading-[1.08] tracking-[-.025em] text-[#5ff0d0]`}
            >
              Here&apos;s when your
              <br />
              <span className="text-white">keyboard came alive.</span>
            </motion.div>
          </div>
        )
      }
    >
      {isNight && <Sticker className="right-[5cqw] top-[14cqw]" color="#c6ff3a">NIGHT SHIFT</Sticker>}
      <Rise i={1} className={`${WIDE} mt-[6cqw] text-[5.4cqw] font-extrabold text-white`}>Your peak hour</Rise>
      <Rise i={2} className={`${WIDE} mt-[2cqw] whitespace-nowrap text-[22cqw] font-black leading-none tracking-[-.04em] text-lime`}>
        {wrap.hasHours ? hour(wrap.peakHour).replace(" ", "") : "—"}
      </Rise>
      <Rise i={3} className={`${WIDE} mt-[3cqw] text-[5cqw] font-extrabold leading-tight text-white`}>{line}</Rise>

      <Rise i={4}>
        <div className="glass relative mt-[4cqw] rounded-[3cqw] px-[3cqw] py-[2.4cqw]">
          <div className="font-mono text-[2.4cqw] font-bold uppercase tracking-[.1em] text-white/75">Most active day</div>
          <div className={`${WIDE} mt-[2cqw] text-[5.4cqw] font-black text-lime`}>{DAY[topDay]}</div>
          <div className="mt-[.8cqw] font-mono text-[3cqw] text-white/90">{fmt(wd[topDay])} contributions</div>
          <div className="absolute bottom-[2.4cqw] right-[3cqw] flex h-[11cqw] w-[36cqw] items-end gap-[.6cqw]">
            {[1, 2, 3, 4, 5, 6, 0].map((d) => (
              <div
                key={d}
                className="flex-1 rounded-t-[.6cqw]"
                style={{
                  height: `${Math.max(8, (wd[d] / mxD) * 100)}%`,
                  background: d === topDay ? "#c6ff3a" : "rgba(255,255,255,0.38)",
                }}
              />
            ))}
          </div>
        </div>
      </Rise>

      <div className="mt-[5cqw] flex h-[26cqw] items-end gap-[.7cqw]">
        {wrap.hours.map((h, k) => (
          <motion.div
            key={k}
            className="flex-1 origin-bottom rounded-t-[1cqw]"
            style={{
              height: `${Math.max(4, (h / mxH) * 100)}%`,
              background: wrap.hasHours && k === wrap.peakHour
                ? "#c6ff3a"
                : `rgba(255,255,255,${(0.28 + (h / mxH) * 0.34).toFixed(2)})`,
            }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.3 + k * 0.025, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          />
        ))}
      </div>
      <div className="mt-[1.5cqw] flex justify-between font-mono text-[2.8cqw] text-white/75"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>
      <Rise i={6} className="mt-[3cqw] font-mono text-[3.2cqw] text-white/90">Weekdays {100 - weekend}% · Weekends {weekend}% · Hours in UTC</Rise>
    </Shell>
  );
}
