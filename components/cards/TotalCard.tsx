"use client";

import { type CardProps, CardTitle, Count, fmt, Rise, Shell, Sticker, WIDE } from "./shared";

export default function TotalCard({ wrap }: CardProps) {
  const t = wrap.totals;
  const label = fmt(t.contributions);
  const size = Math.min(25, 80 / (label.length * 0.68));
  return (
    <Shell bg="#323efe">
      <CardTitle>Contributions</CardTitle>
      <Sticker className="right-[6cqw] top-[16cqw]">TOP {Math.max(1, 100 - wrap.percentile)}%</Sticker>
      <Rise i={1} className={`${WIDE} mt-[14cqw] text-[5.4cqw] font-extrabold text-white`}>You made</Rise>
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
