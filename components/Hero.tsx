"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Brand from "./Brand";
import SquaresField from "./SquaresField";
import { isValidLogin, normalizeLogin } from "@/lib/validate";

const HINT = "No login needed. We only read public GitHub data.";
const YEAR = new Date().getFullYear();

type Sample = { bg: string; fg?: string; label: string; big: string; small?: boolean; note: string; bars?: number[]; hbars?: number[] };
const SAMPLES: Sample[] = [
  { bg: "#ff8a6b", label: "01 / Contributions", big: "1,847", note: "More than 78% of developers.", bars: [30, 45, 38, 62, 55, 80, 100] },
  { bg: "#c6ff3a", label: "03 / When you code", big: "11PM", note: "Your peak hour. Night coder, confirmed.", bars: [40, 12, 8, 25, 35, 70, 100] },
  { bg: "#111", fg: "#c6ff3a", label: "04 / Language of the year", big: "TypeScript", small: true, note: "46% of your year.", hbars: [100, 48, 30, 20] },
  { bg: "#ff4fa3", label: "06 / Top repos", big: "14 repos", note: "412 commits in your top repository.", hbars: [100, 62, 34, 18] },
  { bg: "#5ff0d0", label: "07 / You are", big: "The Midnight Refactorer", small: true, note: "61% of commits after 10 PM." },
];

const STEPS = [
  ["01", "Type a username", "No account and no login. We read only public GitHub data."],
  ["02", "Watch your year", "Tap through your story: busiest day, longest streak, top languages and more."],
  ["03", "Share it", "Send a link or save a poster. Challenge a friend to see who coded harder."],
];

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
    router.push(`/u/${v}`);
  }

  return (
    <>
      <header className="relative grid min-h-[100svh] touch-pan-y grid-rows-[auto_1fr] overflow-hidden">
        <SquaresField />

        <nav className="relative z-10 flex items-center justify-between px-5 py-[18px] sm:px-7 sm:py-5">
          <a href="#" className="flex items-center gap-2.5 text-xl"><Logo /><Brand /></a>
        </nav>

        <div className="relative z-10 flex flex-col items-center justify-center px-5 py-6 text-center">
          <p className="inline-block border-2 border-ink bg-lime px-3 py-1 text-xs font-extrabold uppercase tracking-[.16em] text-[#111] shadow-[3px_3px_0_var(--ink)]">
            {YEAR} edition
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-4 max-w-[1000px] text-balance font-display text-[clamp(2.5rem,8.2vw,7rem)] font-extrabold leading-[1.1] tracking-[-0.035em]"
          >
            Your year on GitHub, rounded{" "}
            <mark className="bg-lime px-[.1em] leading-none text-[#111] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">up.</mark>
          </motion.h1>

          <form
            onSubmit={submit}
            noValidate
            className={`mt-8 flex w-[min(640px,100%)] items-center rounded-full border-[3px] bg-paper p-1.5 shadow-[4px_4px_0_var(--ink)] focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-lime sm:mt-10 sm:p-2 ${err ? "border-[var(--err)]" : "border-ink"}`}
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
              className="min-w-0 flex-1 bg-transparent px-4 py-2 font-mono text-sm font-bold outline-none placeholder:text-ink placeholder:opacity-45 sm:px-5 sm:text-base"
            />
            <button
              type="submit"
              disabled={busy}
              className="shrink-0 whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-extrabold text-lime transition-colors hover:bg-lime hover:text-[#111] active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-70 dark:bg-lime dark:text-[#111] sm:px-6 sm:py-3 sm:text-base"
            >
              {busy ? "Building…" : `Unwrap ${YEAR} →`}
            </button>
          </form>

          <div className="mt-4 h-1 w-[min(640px,100%)] bg-[var(--sq0)]">
            {busy && <motion.div className="h-full bg-[var(--sq4)]" initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 6, ease: "easeOut" }} />}
          </div>
          <p role="status" aria-live="polite" className={`mt-3 min-h-[3.25rem] max-w-[600px] text-sm leading-relaxed ${err ? "text-[var(--err)]" : "opacity-80"}`}>
            {err || HINT}
          </p>
        </div>
      </header>

      <section id="see" className="mx-auto max-w-[1200px] px-5 pb-6 pt-16 sm:px-7 sm:pt-[88px]">
        <p className="text-xs font-bold uppercase tracking-[.16em]">What you get</p>
        <h2 className="mt-3.5 max-w-[760px] text-balance font-display text-[clamp(1.9rem,4.8vw,3.75rem)] font-extrabold leading-none tracking-[-0.04em]">9 cards. One story. Yours.</h2>
        <div className="-mr-5 mt-2 flex snap-x snap-mandatory gap-[26px] overflow-x-auto pb-11 pl-1 pr-3 pt-9">
          {SAMPLES.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className={i % 2 ? "mt-8" : ""}
            >
              <div
                className="flex aspect-[9/16] w-[210px] flex-none snap-start flex-col border-[3px] border-ink p-4 shadow-[6px_6px_0_var(--ink)] transition hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0_var(--ink)] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_var(--ink)]"
                style={{ background: s.bg, color: s.fg ?? "#111" }}
              >
                <div className="text-[11px] font-bold uppercase tracking-[.1em]">{s.label}</div>
                <div className={`mt-auto font-display font-extrabold leading-[.95] tracking-[-0.04em] ${s.small ? "text-[30px]" : "text-[46px]"}`}>{s.big}</div>
                <div className="mt-2.5 text-xs leading-normal">{s.note}</div>
                {s.bars && (
                  <div className="mt-4 flex h-14 items-end gap-[3px]">
                    {s.bars.map((h, k) => <i key={k} className="flex-1 bg-[#111]" style={{ height: `${h}%` }} />)}
                  </div>
                )}
                {s.hbars && (
                  <div className="mt-3.5 grid gap-1.5">
                    {s.hbars.map((w, k) => <i key={k} className="block h-[9px] bg-lime" style={{ width: `${w}%` }} />)}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-[13px] opacity-70">Sample data. Your roundup uses your real GitHub activity.</p>
      </section>

      <section id="how" className="mx-auto max-w-[1200px] px-5 pb-6 pt-16 sm:px-7 sm:pt-[88px]">
        <p className="text-xs font-bold uppercase tracking-[.16em]">How it works</p>
        <h2 className="mt-3.5 max-w-[760px] text-balance font-display text-[clamp(1.9rem,4.8vw,3.75rem)] font-extrabold leading-none tracking-[-0.04em]">From username to story in seconds.</h2>
        <div className="mt-9 grid border-[3px] border-ink md:grid-cols-3">
          {STEPS.map(([n, t, d]) => (
            <div key={n} className="border-b-[3px] border-ink p-7 last:border-b-0 md:border-b-0 md:border-r-[3px] md:last:border-r-0">
              <b className="block font-display text-[52px] font-extrabold leading-none tracking-[-0.04em]">{n}</b>
              <h3 className="mb-2.5 mt-[18px] font-display text-2xl font-extrabold leading-[1.1] tracking-tight">{t}</h3>
              <p className="text-sm leading-relaxed opacity-80">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-[30px] border-[3px] border-ink bg-lime p-[18px_22px] text-sm font-bold leading-relaxed text-[#111] shadow-[6px_6px_0_var(--ink)]">
          Public data only. No account, no OAuth login, and no GitHub credentials required.
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 px-5 pb-10 pt-14 text-[13px] opacity-75 sm:px-7">
        <span><Brand /> © {YEAR}</span>
        <span>Not affiliated with GitHub.</span>
      </footer>
    </>
  );
}
