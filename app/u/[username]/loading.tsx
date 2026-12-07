"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Pill, WIDE } from "@/components/cards/shared";

const SQUARE_COLORS = ["#c6ff3a", "#5ff0d0", "#ff4fa3", "#ffb400"];

export default function Loading() {
  const params = useParams<{ username?: string }>();
  const raw = Array.isArray(params?.username) ? params.username[0] : params?.username;
  let username = "you";
  if (raw) {
    try {
      username = decodeURIComponent(raw);
    } catch {
      username = raw;
    }
  }
  const [step, setStep] = useState(0);

  const steps = [
    `Connecting to GitHub for @${username}...`,
    "Pulling public repositories...",
    "Crunching commits & streaks...",
    "Wrapping up your story...",
  ];

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % steps.length);
    }, 2100);
    return () => window.clearInterval(id);
  }, [steps.length]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex h-[100dvh] items-center justify-center gap-5 bg-[#050505] px-4">
        <div className="relative aspect-[9/16] h-[min(100dvh,880px)] max-w-full overflow-hidden rounded-[28px] bg-[#0b0708] text-white [container-type:size]">
          <i className="holo absolute" style={{ left: "-35cqw", top: "108cqw", width: "100cqw", height: "100cqw" }} />
          <i className="holo absolute" style={{ left: "58cqw", top: "128cqw", width: "60cqw", height: "60cqw" }} />
          <i className="grain pointer-events-none absolute inset-0" />

          <Link
            href="/"
            aria-label="Cancel"
            className="absolute right-[5cqw] top-[7cqw] z-30 font-mono text-[3.6cqw] text-white/85 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]"
          >
            ✕
          </Link>

          <div className="relative z-10 flex h-full flex-col px-[7cqw] pb-[8cqw] pt-[11cqw]">
            <Pill>GitHub-RoundUp</Pill>

            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="grid grid-cols-4 gap-[1.8cqw]">
                {Array.from({ length: 16 }, (_, i) => (
                  <motion.span
                    key={i}
                    className="h-[5.5cqw] w-[5.5cqw] rounded-[1.2cqw]"
                    style={{ background: SQUARE_COLORS[(i + (i >> 2)) % SQUARE_COLORS.length] }}
                    animate={{ opacity: [0.22, 0.95, 0.22], scale: [0.88, 1.04, 0.88] }}
                    transition={{
                      duration: 2.0,
                      repeat: Infinity,
                      delay: ((i % 4) + Math.floor(i / 4)) * 0.14,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>

              <div className={`${WIDE} mt-[8cqw] text-[6.4cqw] font-extrabold leading-tight text-white`}>
                @{username}
              </div>

              <div className="mt-[3.5cqw] flex min-h-[10cqw] items-center justify-center px-[4cqw]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="font-mono text-[3.2cqw] text-white/80"
                  >
                    {steps[step]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <div className="mx-auto h-[1cqw] w-[46cqw] overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full w-[42%] rounded-full bg-lime"
                animate={{ x: ["-100%", "260%"] }}
                transition={{ duration: 1.75, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </div>
      </main>
    </MotionConfig>
  );
}
