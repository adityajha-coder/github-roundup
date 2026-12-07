"use client";

import { type CardProps, CardTitle, dateLabel, fmt, Rise, Shell, WIDE } from "./shared";

export default function CommitsCard({ wrap }: CardProps) {
  const m = wrap.messages;
  const word = m.topWord || "ship";
  const size = Math.min(40, 78 / (word.length * 0.72));
  const strip = (m.words.length ? m.words : ["fix", "wip", "update"]).join("  /  ") + "  /  ";
  return (
    <Shell bg="#e63946">
      <CardTitle>Commit messages</CardTitle>
      <Rise i={1} className={`${WIDE} mt-[10cqw] whitespace-nowrap font-black leading-none tracking-[-.04em] text-lime`}>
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
