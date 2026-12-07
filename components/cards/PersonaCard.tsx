"use client";

import { motion } from "framer-motion";
import type { Mascot as MascotKey } from "@/lib/types";
import { TYPE_NAME } from "@/lib/mascots";
import { type CardProps, Mascot, Rise, Shell, WIDE } from "./shared";

export default function PersonaCard({ wrap }: CardProps) {
  const p = wrap.persona;
  const keys = Object.keys(TYPE_NAME) as MascotKey[];
  const at = keys.indexOf(p.mascot);
  const alts = [1, 2, 3].map((o) => keys[(at + o) % keys.length]);
  return (
    <Shell
      bg="#fe51ad"
      renderIntro={(stage) =>
        stage === 0 ? (
          <div className="flex flex-1 flex-col items-start pt-[10cqw]">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="border-[.45cqw] border-[#111] bg-white px-[3.2cqw] py-[1.2cqw] font-mono text-[2.7cqw] font-extrabold uppercase tracking-[.14em] text-[#111] shadow-[.7cqw_.7cqw_0_#111]"
            >
              Habit Scan
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} mt-[5cqw] text-[8.4cqw] font-black leading-[1.08] tracking-[-.025em] text-[#111]`}
            >
              All those habits
              <br />
              add up to a style.
            </motion.div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, rotate: -12, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className="glass mb-[5cqw] grid h-[26cqw] w-[26cqw] place-items-center rounded-full border-[.5cqw] border-white/60"
            >
              <span className={`${WIDE} text-[13cqw] font-black text-white`}>?</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} text-[8.2cqw] font-black leading-[1.08] tracking-[-.025em] text-white`}
            >
              Meet your
              <br />
              <span className="text-[#111]">developer alter ego.</span>
            </motion.div>
          </div>
        )
      }
    >
      <Rise i={1} className={`${WIDE} mt-[3cqw] text-[5.4cqw] font-extrabold text-[#111]`}>You are</Rise>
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
