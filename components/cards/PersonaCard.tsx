"use client";

import type { Mascot as MascotKey } from "@/lib/types";
import { TYPE_NAME } from "@/lib/mascots";
import { type CardProps, CardTitle, Mascot, Rise, Shell, WIDE } from "./shared";

export default function PersonaCard({ wrap }: CardProps) {
  const p = wrap.persona;
  const keys = Object.keys(TYPE_NAME) as MascotKey[];
  const at = keys.indexOf(p.mascot);
  const alts = [1, 2, 3].map((o) => keys[(at + o) % keys.length]);
  return (
    <Shell bg="#fe51ad">
      <CardTitle color="#111111">Developer type</CardTitle>
      <Rise i={1} className={`${WIDE} mt-[6cqw] text-[5.4cqw] font-extrabold text-[#111]`}>You are</Rise>
      <Rise i={2} className="glass relative mt-[3cqw] overflow-hidden rounded-[3.2cqw] pr-[8cqw]">
        <div className="stripe">GITHUB-ROUNDUP {wrap.year}</div>
        <div className="mt-[4cqw] flex justify-center"><Mascot k={p.mascot} size="34cqw" /></div>
        <div className={`${WIDE} px-[4cqw] py-[4cqw] text-center text-[6.4cqw] font-black leading-[1.1]`}>{p.type}</div>
        {p.reasons.map((r) => (
          <div key={r} className="mx-[4cqw] border-t-[.3cqw] border-white/20 py-[2.2cqw] font-mono text-[3cqw] font-bold">+ {r}</div>
        ))}
        <div className="mx-[4cqw] mb-[4cqw] mt-[3cqw] flex gap-[2cqw]">
          {alts.map((k) => (
            <div key={k} className="glass flex flex-1 flex-col items-center rounded-[3cqw] px-[1cqw] py-[2cqw] text-center font-mono text-[2cqw] font-bold uppercase text-white/85">
              <Mascot k={k} size="12cqw" />
              <span className="mt-[1cqw]">{TYPE_NAME[k]}</span>
            </div>
          ))}
        </div>
      </Rise>
    </Shell>
  );
}
