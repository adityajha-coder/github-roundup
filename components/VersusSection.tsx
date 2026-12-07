"use client";

import { type FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { isValidLogin, normalizeLogin } from "@/lib/validate";
import { track } from "@/lib/analytics";

const PREVIEW_ROUNDS = [
  { num: "01", label: "Output", a: "1,847", b: "1,420", win: "a" as const, share: 57 },
  { num: "02", label: "Commits", a: "912", b: "1,040", win: "b" as const, share: 47 },
  { num: "03", label: "Streak", a: "44d", b: "19d", win: "a" as const, share: 70 },
  { num: "04", label: "Collab", a: "184", b: "96", win: "a" as const, share: 66 },
  { num: "05", label: "Langs", a: "5", b: "8", win: "b" as const, share: 38 },
];

export default function VersusSection({ standalone = false }: { standalone?: boolean }) {
  const router = useRouter();
  const [userA, setUserA] = useState("");
  const [userB, setUserB] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const a = normalizeLogin(userA);
    const b = normalizeLogin(userB);
    if (!a || !b) return setErr("Enter both GitHub usernames to start the duel.");
    if (!isValidLogin(a) || !isValidLogin(b)) {
      return setErr("One of those doesn’t look like a GitHub username.");
    }
    if (a.toLowerCase() === b.toLowerCase()) {
      return setErr("Pick two different GitHub accounts to compare.");
    }
    setErr("");
    setBusy(true);
    track("vs_searched", { userA: a, userB: b, source: standalone ? "standalone" : "home" });
    router.push(`/vs/${a}/${b}`);
  }

  return (
    <section
      id="versus"
      className={`mx-auto max-w-[1200px] px-4 sm:px-7 ${standalone ? "pt-6" : "pb-20 pt-8 sm:pt-14"}`}
    >
      <div className="grid overflow-hidden border-[3px] border-ink shadow-[10px_10px_0_var(--ink)] lg:grid-cols-[1.08fr_1fr]">
        {/* Left: Editorial Split Duel Showcase */}
        <div className="relative flex min-w-0 flex-col justify-between bg-[#111] p-5 text-white sm:p-9">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-block -skew-x-12 border-2 border-lime bg-lime px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[.14em] text-[#111]">
                <span className="inline-block skew-x-12">Head-to-Head · VS Friend</span>
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-white/55">
                5 Rounds · Instant Verdict
              </span>
            </div>

            <h2 className="mt-5 font-display text-[clamp(2rem,4.3vw,3.4rem)] font-extrabold leading-[.98] tracking-[-0.035em]">
              Settle it in{" "}
              <span className="text-lime underline decoration-[#fe51ad] decoration-[4px] underline-offset-[6px]">
                5 cards.
              </span>
            </h2>
            <p className="mt-3 max-w-[460px] text-sm leading-relaxed text-white/75">
              Pit your GitHub year against a friend across Contributions, Commits, Streak, Collaboration, and Languages used. Best of 5 takes the crown.
            </p>
          </div>

          {/* Diagonal Matchup Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 rounded-2xl border-2 border-white/20 bg-white/[0.04] p-4 sm:p-5"
          >
            {/* Split Header Banner */}
            <div className="relative grid grid-cols-2 overflow-hidden rounded-xl border-2 border-[#111]">
              <div className="bg-[#323efe] px-3.5 py-3 text-left">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-white/75">
                  Player 01
                </div>
                <div className="mt-0.5 truncate font-display text-lg font-black text-white">
                  @alice
                </div>
              </div>
              <div className="bg-[#fe51ad] px-3.5 py-3 text-right text-[#111]">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#111]/75">
                  Player 02
                </div>
                <div className="mt-0.5 truncate font-display text-lg font-black">
                  @bob
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="-rotate-3 border-2 border-[#111] bg-lime px-3 py-1 font-display text-xs font-black uppercase tracking-[.06em] text-[#111] shadow-[3px_3px_0_#111] sm:text-sm">
                  @alice wins 3-2
                </span>
              </div>
            </div>

            {/* 5 Mini Rounds */}
            <div className="mt-4 space-y-2.5">
              {PREVIEW_ROUNDS.map((r) => (
                <div key={r.num} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 font-mono text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[.08em] text-white/55">
                      {r.num} {r.label}
                    </span>
                    <span className={`font-black tabular-nums ${r.win === "a" ? "text-lime" : "text-white/60"}`}>
                      {r.a}
                    </span>
                  </div>
                  <div className="flex h-2 w-16 overflow-hidden rounded-full bg-white/15 sm:w-20">
                    <div
                      className={r.win === "a" ? "bg-lime" : "bg-white/40"}
                      style={{ width: `${r.share}%` }}
                    />
                    <div
                      className={`flex-1 ${r.win === "b" ? "bg-[#fe51ad]" : "bg-white/15"}`}
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <span className={`font-black tabular-nums ${r.win === "b" ? "text-[#fe51ad]" : "text-white/60"}`}>
                      {r.b}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Twin-Corner Challenge Launchpad */}
        <div className="flex min-w-0 flex-col justify-center border-t-[3px] border-ink bg-paper p-5 sm:p-9 lg:border-l-[3px] lg:border-t-0">
          <div className="font-mono text-xs font-extrabold uppercase tracking-[.16em] opacity-70">
            Start a showdown
          </div>
          <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Pick two handles.
          </h3>

          <form onSubmit={submit} noValidate className="mt-6 flex flex-col">
            {/* Player 1 */}
            <label className="block border-[3px] border-ink bg-white p-3.5 text-[#111] shadow-[4px_4px_0_var(--ink)] focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-lime">
              <span className="flex items-center justify-between font-mono text-[11px] font-extrabold uppercase tracking-[.12em] text-[#111]/65">
                <span>01 · Challenger</span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#323efe]" />
              </span>
              <input
                value={userA}
                onChange={(e) => { setUserA(e.target.value); if (err) setErr(""); }}
                placeholder="@your-github"
                aria-label="Challenger GitHub username"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                maxLength={80}
                className="mt-1.5 w-full bg-transparent font-mono text-base font-bold text-[#111] outline-none placeholder:text-[#111]/40"
              />
            </label>

            {/* Floating Tilted VS Medallion */}
            <div className="relative z-10 -my-3.5 flex justify-center">
              <span className="-rotate-6 border-[3px] border-[#111] bg-lime px-4 py-1 font-display text-lg font-black tracking-tight text-[#111] shadow-[4px_4px_0_#111]">
                VS
              </span>
            </div>

            {/* Player 2 */}
            <label className="block border-[3px] border-ink bg-white p-3.5 text-[#111] shadow-[4px_4px_0_var(--ink)] focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-[#fe51ad]">
              <span className="flex items-center justify-between font-mono text-[11px] font-extrabold uppercase tracking-[.12em] text-[#111]/65">
                <span>02 · Friend</span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#fe51ad]" />
              </span>
              <input
                value={userB}
                onChange={(e) => { setUserB(e.target.value); if (err) setErr(""); }}
                placeholder="@friend-github"
                aria-label="Friend GitHub username"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                maxLength={80}
                className="mt-1.5 w-full bg-transparent font-mono text-base font-bold text-[#111] outline-none placeholder:text-[#111]/40"
              />
            </label>

            <button
              type="submit"
              disabled={busy}
              className="mt-6 w-full rounded-full border-[3px] border-ink bg-ink px-6 py-3.5 font-display text-base font-black text-lime shadow-[4px_4px_0_var(--ink)] transition hover:bg-lime hover:text-[#111] active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-65 dark:bg-lime dark:text-[#111]"
            >
              {busy ? "Comparing repos & commits…" : "Run 5-Card Face-Off →"}
            </button>

            <div className="mt-3 h-1 w-full bg-[var(--sq0)]">
              {busy && (
                <motion.div
                  className="h-full bg-[var(--sq4)]"
                  initial={{ width: 0 }}
                  animate={{ width: "92%" }}
                  transition={{ duration: 6, ease: "easeOut" }}
                />
              )}
            </div>

            <p
              role="status"
              aria-live="polite"
              className={`mt-2.5 min-h-[1.5rem] font-mono text-xs font-bold ${err ? "text-[var(--err)]" : "opacity-65"}`}
            >
              {err || "No login required. Public GitHub activity only."}
            </p>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-ink/15 pt-4 font-mono text-xs">
            <span className="opacity-65">Quick example:</span>
            <Link
              href="/vs/torvalds/gaearon"
              className="font-extrabold underline decoration-lime decoration-2 underline-offset-4 hover:opacity-80"
            >
              @torvalds vs @gaearon →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

