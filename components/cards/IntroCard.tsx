"use client";

import { motion } from "framer-motion";
import { Avatar, type CardProps, H, Pill, Rise, Shell, WIDE } from "./shared";

export default function IntroCard({ wrap }: CardProps) {
  const firstName = wrap.name?.trim().split(/\s+/)[0] || wrap.login;
  const handleSize = Math.min(8.2, 76 / (Math.max(6, wrap.login.length + 4) * 0.6));

  return (
    <Shell
      holo
      renderIntro={(stage) =>
        stage === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center px-[2cqw]">
            <img src={wrap.avatarUrl} alt="" className="hidden" aria-hidden />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} w-full text-[9cqw] font-extrabold leading-[1.08] tracking-[-.025em] text-white`}
            >
              Stalking
              <br />
              <span
                className="block break-all text-lime"
                style={{ fontSize: `${handleSize}cqw` }}
              >
                @{wrap.login}...
              </span>
            </motion.div>
            <div className="mt-[5cqw] h-[1cqw] w-[42cqw] overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full origin-left rounded-full bg-lime"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.2, duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[4.2cqw] border-[.5cqw] border-lime/70 p-[1.2cqw] shadow-[0_2cqw_6cqw_rgba(198,255,58,0.2)]"
            >
              <Avatar src={wrap.avatarUrl} login={wrap.login} size="20cqw" square />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} mt-[5cqw] text-[8.4cqw] font-black leading-[1.08] tracking-[-.025em] text-white`}
            >
              Yep, we got
              <br />
              <span className="holotxt">all the receipts.</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-[3cqw] font-mono text-[3cqw] text-white/75"
            >
              Brace yourself, {firstName}.
            </motion.p>
          </div>
        )
      }
    >
      <Pill className="mt-[3.5cqw]">GitHub-RoundUp</Pill>
      <Rise i={1} className="mt-[6cqw] self-center">
        <Avatar src={wrap.avatarUrl} login={wrap.login} size="22cqw" square />
      </Rise>
      <Rise i={2} className={`${WIDE} mt-[5cqw] text-[27cqw] font-black leading-none tracking-[-.04em] text-lime`}>{wrap.year}</Rise>
      <Rise i={3}>
        <H className="mt-[4cqw]">
          Hey, {firstName}.
          <br />
          Let&apos;s rewind your year.
        </H>
      </Rise>
      <Rise i={4} className="mt-[3cqw] font-mono text-[3.2cqw] text-white/85">@{wrap.login} · tap to start</Rise>
    </Shell>
  );
}
