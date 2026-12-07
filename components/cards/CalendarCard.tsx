"use client";

import { motion } from "framer-motion";
import type { Wrap } from "@/lib/types";
import { type CardProps, dateLabel, fmt, H, MON, MONTH, Rise, Shell, WIDE } from "./shared";

const INTRO_TILES = [0.2, 0.55, 0.9, 0.35, 1, 0.65, 0.25, 0.85, 0.45, 1, 0.3, 0.75, 0.95, 0.4];

export default function CalendarCard({ wrap }: CardProps) {
  const byMonth: Wrap["calendar"][] = Array.from({ length: 12 }, () => []);
  wrap.calendar.forEach((d) => byMonth[+d.date.slice(5, 7) - 1].push(d));
  const mx = Math.max(1, ...wrap.calendar.map((d) => d.count));
  const hot = wrap.months.indexOf(Math.max(...wrap.months));
  const op = [0.14, 0.38, 0.62, 0.82, 1];
  return (
    <Shell
      bg="#f5f2eb"
      renderIntro={(stage) =>
        stage === 0 ? (
          <div className="flex flex-1 flex-col pt-[8cqw]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} text-[8.4cqw] font-extrabold leading-[1.08] tracking-[-.025em] text-[#111]`}
            >
              Day after day,
              <br />
              square by square.
            </motion.div>
            <div className="mt-auto mb-[10cqw] grid grid-cols-7 gap-[1.8cqw]">
              {INTRO_TILES.map((o, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.12 + i * 0.045, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="aspect-square rounded-[1.2cqw]"
                  style={{ background: `hsl(${i * 22 + 320} 90% 54% / ${o})` }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-auto flex flex-col items-start pb-[14cqw]">
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-[5cqw] h-[11cqw] w-[11cqw] rounded-[2cqw] border-[.45cqw] border-[#111] bg-lime shadow-[.8cqw_.8cqw_0_#111]"
            />
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} text-[8.6cqw] font-black leading-[1.12] tracking-[-.025em] text-[#111]`}
            >
              One month{" "}
              <span className="inline-block bg-lime px-[1.8cqw] py-[.4cqw]">owned</span>{" "}
              the calendar.
            </motion.div>
          </div>
        )
      }
    >
      <Rise i={1}><H className="mt-[2cqw] !text-[#111111]">{MONTH[hot]} was your month.</H></Rise>
      <div className="mt-[6cqw] grid grid-cols-4 gap-x-[3cqw] gap-y-[3.5cqw]">
        {byMonth.map((days, m) => (
          <div key={m}>
            <div className={`mb-[1.2cqw] inline-block px-[.8cqw] py-[.3cqw] font-mono text-[2.6cqw] font-bold tracking-[.08em] ${m === hot ? "bg-lime text-[#111]" : "text-[#111]/80"}`}>
              {MON[m].toUpperCase()}{m === hot ? ` · ${fmt(wrap.months[m])}` : ""}
            </div>
            <div className="grid grid-flow-col grid-cols-6 grid-rows-[repeat(7,auto)] gap-[.5cqw]">
              {days.map((d) => {
                const l = d.count === 0 ? 0 : Math.min(4, Math.ceil((d.count / mx) * 4));
                return (
                  <b
                    key={d.date}
                    className="pop block aspect-square rounded-[.5cqw]"
                    style={{ gridRow: d.weekday + 1, background: `hsl(${m * 28 + 330} 90% 52% / ${op[l]})`, animationDelay: `${m * 120}ms` }}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <Rise i={3} className="mt-[5cqw] space-y-[1cqw] font-mono text-[3.2cqw] leading-snug text-[#111]/85">
        <div>
          Longest streak:{" "}
          <span className="inline-block bg-lime px-[.8cqw] py-[.2cqw] font-bold text-[#111]">
            {wrap.streak.longest} {wrap.streak.longest === 1 ? "day" : "days"}
          </span>
        </div>
        <div>
          Busiest day:{" "}
          <span className="inline-block bg-lime px-[.8cqw] py-[.2cqw] font-bold text-[#111]">
            {dateLabel(wrap.busiest.date)}, {wrap.busiest.count} {wrap.busiest.count === 1 ? "contribution" : "contributions"}
          </span>
        </div>
      </Rise>
    </Shell>
  );
}
