"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Mascot as MascotKey } from "@/lib/types";
import { TYPE_NAME } from "@/lib/mascots";
import { type CardProps, Mascot, Rise, Shell, WIDE } from "./shared";

type ReasonPart = { lead: string; sub: string | null };

function splitReason(r: string): ReasonPart {
  const colonIdx = r.indexOf(": ");
  if (colonIdx > 0) {
    return {
      sub: r.slice(0, colonIdx),
      lead: r.slice(colonIdx + 2),
    };
  }
  const numMatch = /^([\d,.]+(?:%|x|-day)?)\s+(.+)$/i.exec(r);
  if (numMatch) {
    return {
      lead: numMatch[1],
      sub: numMatch[2],
    };
  }
  return { lead: r, sub: null };
}

function PersonaLoader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="mb-[5.5cqw] w-[62cqw] rounded-[2.4cqw] border-[.45cqw] border-[#111] bg-white px-[3.6cqw] py-[2.8cqw] text-left shadow-[.8cqw_.8cqw_0_#111]"
    >
      <div className="flex items-center justify-between font-mono text-[2.7cqw] font-black uppercase tracking-[.12em] text-[#111]">
        <span className="flex items-center gap-[1.6cqw]">
          <motion.span
            aria-hidden
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ repeat: Infinity, duration: 0.9, ease: "easeInOut" }}
            className="inline-block h-[2.2cqw] w-[2.2cqw] rounded-full bg-[#fe51ad]"
          />
          <span>
            Loading
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ repeat: Infinity, duration: 0.9, delay: d * 0.18 }}
              >
                .
              </motion.span>
            ))}
          </span>
        </span>
      </div>
      <div className="mt-[2.2cqw] h-[3.2cqw] w-full overflow-hidden rounded-[.9cqw] border-[.35cqw] border-[#111] bg-[#111]/10">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 3.45, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full origin-left bg-lime"
        />
      </div>
    </motion.div>
  );
}

export default function PersonaCard({ wrap }: CardProps) {
  const p = wrap.persona;
  const keys = Object.keys(TYPE_NAME) as MascotKey[];
  const at = keys.indexOf(p.mascot);
  const alts = [1, 2, 3].map((o) => keys[(at + o) % keys.length]);
  return (
    <Shell
      bg="#fe51ad"
      persistentIntro
      renderIntro={(stage) => (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <PersonaLoader />
          <div className="h-[22cqw] w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`${WIDE} text-[8.2cqw] font-black leading-[1.08] tracking-[-.025em] text-white`}
              >
                {stage === 0 ? (
                  <>
                    All those habits
                    <br />
                    <span className="text-[#111]">add up to a style.</span>
                  </>
                ) : (
                  <>
                    Meet your
                    <br />
                    <span className="text-[#111]">developer alter ego.</span>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      )}
    >
      <Rise i={1} className="mt-[4cqw] flex items-center justify-between gap-[2cqw]">
        <div className="inline-block -rotate-[2deg] -skew-x-[10deg] border-[.4cqw] border-[#111] bg-lime px-[3.2cqw] py-[.75cqw] shadow-[.65cqw_.65cqw_0_#111]">
          <span className={`${WIDE} inline-block skew-x-[10deg] text-[4.1cqw] font-black uppercase tracking-[.06em] text-[#111]`}>
            You are
          </span>
        </div>
        <span className="font-mono text-[2.3cqw] font-extrabold uppercase tracking-[.12em] text-[#111]/75">
          Alter Ego · {wrap.year}
        </span>
      </Rise>

      <Rise i={2} className="mt-[3.6cqw] flex justify-center">
        <motion.div
          initial={{ scale: 0.84, rotate: -4 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.18, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-full p-[1.5cqw] shadow-[0_2cqw_4cqw_rgba(0,0,0,0.28)]"
          style={{
            background: "conic-gradient(from var(--a, 0deg), #ff3d9a, #ffb400, #c6ff3a, #19e6c1, #3a7bff, #b04bff, #ff3d9a)",
            animation: "ang 7s linear infinite",
          }}
        >
          <div className="rounded-full bg-[#fe51ad]">
            <Mascot k={p.mascot} size="38cqw" />
          </div>
        </motion.div>
      </Rise>

      <Rise i={3} className="mt-[3cqw] text-center">
        <div className={`${WIDE} text-balance text-[8.2cqw] font-black leading-[1.03] tracking-[-.03em] text-white drop-shadow-[0_.45cqw_0_rgba(17,17,17,0.22)]`}>
          {p.type}
        </div>
        <div aria-hidden className="mx-auto mt-[2.2cqw] h-[.6cqw] w-[14cqw] bg-[#111]" />
      </Rise>

      <Rise i={4} className="mt-[3cqw]">
        {p.reasons.map((r, idx) => {
          const { lead, sub } = splitReason(r);
          const leadSize = lead.length > 10 ? "text-[3.8cqw]" : "text-[5.2cqw]";
          return (
            <div key={r}>
              {idx > 0 && <div aria-hidden className="h-[.22cqw] w-full bg-[#111]/15" />}
              <div className="flex items-center justify-between gap-[2.8cqw] py-[2.2cqw]">
                <div className="flex min-w-0 flex-1 items-center gap-[2.4cqw]">
                  <span className="inline-block shrink-0 -skew-x-[12deg] bg-[#111] px-[1.5cqw] py-[.35cqw]">
                    <span className="inline-block skew-x-[12deg] font-mono text-[2.2cqw] font-black leading-none text-lime">
                      0{idx + 1}
                    </span>
                  </span>
                  <span className="text-[3.3cqw] font-bold leading-[1.2] text-[#111]/85">
                    {sub ?? lead}
                  </span>
                </div>
                {sub !== null && (
                  <span
                    className={`${WIDE} max-w-[44%] shrink-0 text-right font-black leading-[1.05] tracking-[-.02em] text-white drop-shadow-[0_.3cqw_0_rgba(17,17,17,0.22)] ${leadSize}`}
                  >
                    {lead}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </Rise>

      <Rise i={5} className="mt-[4.5cqw] border-t-[.22cqw] border-[#111]/15 pt-[3.2cqw]">
        <div className="mb-[2.2cqw] text-center font-mono text-[2.1cqw] font-extrabold uppercase tracking-[.14em] text-[#111]/65">
          Other Archetypes
        </div>
        <div className="grid grid-cols-3 gap-[2cqw]">
          {alts.map((k) => (
            <div
              key={k}
              className="flex flex-col items-center text-center font-mono text-[2cqw] font-extrabold uppercase leading-[1.2] text-[#111]/85"
            >
              <Mascot k={k} size="12cqw" />
              <span className="mt-[1.2cqw]">{TYPE_NAME[k]}</span>
            </div>
          ))}
        </div>
      </Rise>
    </Shell>
  );
}
