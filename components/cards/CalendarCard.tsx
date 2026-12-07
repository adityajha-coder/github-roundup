"use client";

import type { Wrap } from "@/lib/types";
import { type CardProps, CardTitle, dateLabel, fmt, H, MON, MONTH, Rise, Shell } from "./shared";

export default function CalendarCard({ wrap }: CardProps) {
  const byMonth: Wrap["calendar"][] = Array.from({ length: 12 }, () => []);
  wrap.calendar.forEach((d) => byMonth[+d.date.slice(5, 7) - 1].push(d));
  const mx = Math.max(1, ...wrap.calendar.map((d) => d.count));
  const hot = wrap.months.indexOf(Math.max(...wrap.months));
  const op = [0.14, 0.38, 0.62, 0.82, 1];
  return (
    <Shell bg="#f5f2eb">
      <CardTitle color="#111111">Your year in squares</CardTitle>
      <Rise i={1}><H className="mt-[5cqw] !text-[#111111]">{MONTH[hot]} was your month.</H></Rise>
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
            {wrap.streak.longest} days
          </span>
        </div>
        <div>
          Busiest day: {dateLabel(wrap.busiest.date)},{" "}
          <span className="inline-block bg-lime px-[.8cqw] py-[.2cqw] font-bold text-[#111]">
            {wrap.busiest.count} contributions
          </span>
        </div>
      </Rise>
    </Shell>
  );
}
