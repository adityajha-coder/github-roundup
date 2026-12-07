"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Brand from "./Brand";
import SquaresField from "./SquaresField";
import VersusSection from "./VersusSection";
import { isValidLogin, normalizeLogin } from "@/lib/validate";
import { track } from "@/lib/analytics";

const HINT = "No login needed. We only read public GitHub data.";
const YEAR = new Date().getFullYear();

function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 shrink-0" aria-hidden>
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#111111" stroke="#c6ff3a" strokeWidth="3" />
      <rect x="14" y="14" width="15" height="15" rx="4" fill="#3f8f0f" />
      <rect x="14" y="35" width="15" height="15" rx="4" fill="#7fc41f" />
      <rect x="35" y="35" width="15" height="15" rx="4" fill="#c6ff3a" />
      <path d="M36 27L48 15M48 15H37M48 15V26" stroke="#c6ff3a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Hero() {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== input.current) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    const resetBusy = () => setBusy(false);
    window.addEventListener("keydown", k);
    window.addEventListener("pageshow", resetBusy);
    return () => {
      window.removeEventListener("keydown", k);
      window.removeEventListener("pageshow", resetBusy);
    };
  }, []);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const v = normalizeLogin(value);
    if (!v) return setErr("Enter a GitHub username to start.");
    if (!isValidLogin(v)) return setErr("That doesn’t look like a GitHub username. Use letters, numbers and single hyphens.");
    setErr("");
    setBusy(true);
    track("wrap_searched", { username: v });
    router.push(`/u/${v}`);
  }

  return (
    <main className="relative isolate touch-pan-y overflow-hidden">
      <SquaresField mask="radial-gradient(ellipse 52% 44vh at 50% 50vh, transparent 34%, #000 86%)" />
      <header className="relative grid min-h-[max(100svh,560px)] grid-rows-[auto_1fr]">

        <nav className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-7 sm:py-5">
          <a
            href="#"
            className="inline-flex max-w-full items-center gap-2 rounded-full border-2 border-ink bg-paper/95 px-3 py-1.5 text-base shadow-[3px_3px_0_var(--ink)] backdrop-blur-sm transition hover:-translate-y-0.5 sm:gap-2.5 sm:px-3.5 sm:text-xl"
          >
            <span className="scale-[.86] sm:scale-100"><Logo /></span>
            <Brand />
          </a>
        </nav>

        <div className="relative z-10 flex flex-col items-center justify-center px-4 py-4 text-center sm:px-5 sm:py-6">
          <p className="inline-block border-2 border-ink bg-lime px-3 py-1 text-xs font-extrabold uppercase tracking-[.16em] text-[#111] shadow-[3px_3px_0_var(--ink)]">
            {YEAR} edition
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-3 max-w-[22rem] text-balance font-display text-[clamp(2.35rem,11vw,7rem)] font-extrabold leading-[1.03] tracking-[-0.045em] sm:mt-4 sm:max-w-[1000px] sm:text-[clamp(2.5rem,8.2vw,7rem)] sm:leading-[1.1] sm:tracking-[-0.035em]"
          >
            Your year on GitHub, rounded{" "}
            <mark className="bg-lime px-[.1em] leading-none text-[#111] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">up.</mark>
          </motion.h1>

          <form
            onSubmit={submit}
            noValidate
            className={`mt-6 flex w-[min(640px,100%)] flex-col items-stretch gap-1.5 rounded-[1.75rem] border-[3px] bg-paper p-1.5 shadow-[4px_4px_0_var(--ink)] focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-lime sm:mt-10 sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:p-2 ${err ? "border-[var(--err)]" : "border-ink"}`}
          >
            <input
              ref={input}
              value={value}
              onChange={(e) => { setValue(e.target.value); if (err) setErr(""); }}
              placeholder="@github-username"
              aria-label="GitHub username"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={80}
              className="min-w-0 w-full flex-1 bg-transparent px-4 py-2.5 font-mono text-base font-bold outline-none placeholder:text-ink placeholder:opacity-45 sm:w-auto sm:px-5 sm:py-2"
            />
            <button
              type="submit"
              disabled={busy}
              className="w-full shrink-0 whitespace-nowrap rounded-full bg-ink px-5 py-3 text-base font-extrabold text-lime transition-colors hover:bg-lime hover:text-[#111] active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-70 dark:bg-lime dark:text-[#111] sm:w-auto sm:px-6 sm:py-3"
            >
              {busy ? "Building…" : `Unwrap ${YEAR} →`}
            </button>
          </form>

          <div className="mt-3 h-1 w-[min(640px,100%)] bg-[var(--sq0)] sm:mt-4">
            {busy && <motion.div className="h-full bg-[var(--sq4)]" initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 6, ease: "easeOut" }} />}
          </div>
          <p role="status" aria-live="polite" className={`mt-2 min-h-[2.5rem] max-w-[600px] text-sm leading-relaxed sm:mt-3 sm:min-h-[3.25rem] ${err ? "text-[var(--err)]" : "opacity-80"}`}>
            {err || HINT}
          </p>
        </div>
      </header>
      <div className="relative z-10">
        <VersusSection />
      </div>
    </main>
  );
}
