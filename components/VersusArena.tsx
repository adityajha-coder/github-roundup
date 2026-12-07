"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Brand from "./Brand";
import type { VersusResult } from "@/lib/versus";
import { isValidLogin, normalizeLogin } from "@/lib/validate";
import { track } from "@/lib/analytics";

export default function VersusArena({ result }: { result: VersusResult }) {
  const router = useRouter();
  const { a, b, rounds, aScore, bScore, ties, winner, headline, subline } = result;
  const [copied, setCopied] = useState(false);
  const [rematchOpen, setRematchOpen] = useState(false);
  const [handleA, setHandleA] = useState(a.login);
  const [handleB, setHandleB] = useState(b.login);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    track("vs_viewed", {
      userA: a.login,
      userB: b.login,
      winner: winner === "a" ? a.login : winner === "b" ? b.login : "tie",
      aScore,
      bScore,
    });
  }, [a.login, b.login, winner, aScore, bScore]);

  async function shareBattle() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${a.login} vs ${b.login} | GitHub-RoundUp`,
          text: `${headline} across 5 GitHub cards!`,
          url,
        });
        track("wrap_shared", { kind: "vs", userA: a.login, userB: b.login });
        return;
      } catch {
        // Fallback to clipboard when share dialog is dismissed or unavailable.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      track("wrap_shared", { kind: "vs", userA: a.login, userB: b.login });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts.
    }
  }

  function submitRematch(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const uA = normalizeLogin(handleA);
    const uB = normalizeLogin(handleB);
    if (!uA || !uB) return setErr("Enter both GitHub usernames.");
    if (!isValidLogin(uA) || !isValidLogin(uB)) return setErr("One of those doesn't look like a valid GitHub username.");
    if (uA.toLowerCase() === uB.toLowerCase()) return setErr("Pick two different GitHub accounts to battle.");
    setErr("");
    setBusy(true);
    track("vs_searched", { userA: uA, userB: uB, source: "arena_rematch" });
    router.push(`/vs/${uA}/${uB}`);
  }

  return (
    <main className="min-h-[100svh] pb-20">
      <nav className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-7 sm:py-5">
        <Link href="/" className="flex items-center gap-2 text-lg">
          <Brand />
        </Link>
        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center sm:gap-2.5">
          <Link
            href={`/vs/${b.login}/${a.login}`}
            className="flex items-center justify-center rounded-full border-2 border-ink bg-paper px-2.5 py-2 font-mono text-[11px] font-extrabold uppercase tracking-[.06em] transition hover:-translate-y-0.5 sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[.08em]"
          >
            Swap Sides
          </Link>
          <button
            type="button"
            onClick={() => setRematchOpen((o) => !o)}
            className="flex items-center justify-center rounded-full border-2 border-ink bg-paper px-2.5 py-2 font-mono text-[11px] font-extrabold uppercase tracking-[.06em] transition hover:-translate-y-0.5 sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[.08em]"
          >
            {rematchOpen ? "Close" : "New Duel"}
          </button>
          <button
            type="button"
            onClick={shareBattle}
            className="col-span-2 flex items-center justify-center rounded-full border-2 border-ink bg-lime px-2.5 py-2 font-mono text-[11px] font-extrabold uppercase tracking-[.06em] text-[#111] shadow-[3px_3px_0_var(--ink)] transition hover:-translate-y-0.5 sm:col-span-1 sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[.08em]"
          >
            {copied ? "Link Copied" : "Share Result"}
          </button>
        </div>
      </nav>

      {rematchOpen && (
        <div className="mx-auto mb-6 max-w-[1100px] px-4 sm:px-7">
          <form
            onSubmit={submitRematch}
            noValidate
            className="border-[3px] border-ink bg-lime p-4 text-[#111] shadow-[6px_6px_0_var(--ink)] sm:p-5"
          >
            <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr_auto]">
              <input
                value={handleA}
                onChange={(e) => { setHandleA(e.target.value); if (err) setErr(""); }}
                placeholder="@player-1"
                aria-label="First GitHub username"
                spellCheck={false}
                maxLength={80}
                className="rounded-full border-2 border-[#111] bg-white px-4 py-2.5 font-mono text-base font-bold text-[#111] outline-none"
              />
              <span className="text-center font-display text-lg font-black">VS</span>
              <input
                value={handleB}
                onChange={(e) => { setHandleB(e.target.value); if (err) setErr(""); }}
                placeholder="@player-2"
                aria-label="Second GitHub username"
                spellCheck={false}
                maxLength={80}
                className="rounded-full border-2 border-[#111] bg-white px-4 py-2.5 font-mono text-base font-bold text-[#111] outline-none"
              />
              <button
                type="submit"
                disabled={busy}
                className="rounded-full bg-[#111] px-5 py-2.5 font-mono text-xs font-extrabold uppercase tracking-[.08em] text-lime transition hover:opacity-90 disabled:opacity-60"
              >
                {busy ? "Loading…" : "Fight →"}
              </button>
            </div>
            {err && <p className="mt-2.5 font-mono text-xs font-bold text-[#9d174d]">{err}</p>}
          </form>
        </div>
      )}

      <section className="mx-auto max-w-[1100px] px-4 pt-2 sm:px-7">
        {/* Verdict & Scoreboard Hero */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden border-[3px] border-ink bg-[#111] p-4 text-white shadow-[6px_6px_0_var(--ink)] sm:p-8 sm:shadow-[8px_8px_0_var(--ink)]"
        >
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
            {/* Player A */}
            <Link
              href={`/u/${a.login}`}
              className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] p-3 transition hover:border-lime/70 sm:gap-4 sm:p-4"
            >
              <div className={`relative shrink-0 rounded-full p-1 ${winner === "a" ? "bg-lime" : "bg-white/25"}`}>
                <img
                  src={a.avatarUrl}
                  alt={`@${a.login}`}
                className="h-14 w-14 rounded-full object-cover sm:h-20 sm:w-20"
                />
                {winner === "a" && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-full border-2 border-[#111] bg-lime px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-[.08em] text-[#111]">
                    WIN
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="font-mono text-xs font-bold uppercase tracking-[.12em] text-white/60">
                  Player 01
                </div>
                <div className="truncate font-display text-xl font-black tracking-tight group-hover:text-lime sm:text-2xl">
                  @{a.login}
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-mono text-xs text-white/75">
                  <img src={`/mascots/${a.persona.mascot}.png`} alt="" className="h-4 w-4 object-contain" />
                  <span className="truncate">{a.persona.type}</span>
                </div>
              </div>
              <div className="ml-auto pl-1 font-wide text-3xl font-black tabular-nums text-lime sm:pl-2 sm:text-5xl">
                {aScore}
              </div>
            </Link>

            {/* Center Verdict Badge */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="-rotate-2 border-[3px] border-[#111] bg-lime px-5 py-2.5 text-[#111] shadow-[5px_5px_0_#fe51ad]">
                <div className="font-mono text-[11px] font-extrabold uppercase tracking-[.18em]">
                  {a.year} · 5-Card Verdict
                </div>
                <div className="mt-0.5 font-display text-2xl font-black tracking-tight sm:text-3xl">
                  {headline}
                </div>
              </div>
              <p className="mt-3 max-w-[260px] font-mono text-xs font-bold text-white/70">
                {subline}
                {ties > 0 ? ` · ${ties} tied` : ""}
              </p>
              <div className="mt-3 flex items-center gap-1.5">
                {rounds.map((r) => (
                  <span
                    key={r.id}
                    title={`${r.num} ${r.title}: ${r.winner === "a" ? a.login : r.winner === "b" ? b.login : "Tie"}`}
                    className={`grid h-6 w-6 place-items-center rounded-md font-mono text-[10px] font-black ${
                      r.winner === "a"
                        ? "bg-lime text-[#111]"
                        : r.winner === "b"
                          ? "bg-[#fe51ad] text-[#111]"
                          : "bg-white/20 text-white"
                    }`}
                  >
                    {r.winner === "a" ? "1" : r.winner === "b" ? "2" : "="}
                  </span>
                ))}
              </div>
            </div>

            {/* Player B */}
            <Link
              href={`/u/${b.login}`}
              className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] p-3 transition hover:border-[#fe51ad]/70 sm:gap-4 sm:p-4 md:flex-row-reverse md:text-right"
            >
              <div className={`relative shrink-0 rounded-full p-1 ${winner === "b" ? "bg-[#fe51ad]" : "bg-white/25"}`}>
                <img
                  src={b.avatarUrl}
                  alt={`@${b.login}`}
                className="h-14 w-14 rounded-full object-cover sm:h-20 sm:w-20"
                />
                {winner === "b" && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-full border-2 border-[#111] bg-[#fe51ad] px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-[.08em] text-[#111]">
                    WIN
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="font-mono text-xs font-bold uppercase tracking-[.12em] text-white/60">
                  Player 02
                </div>
                <div className="truncate font-display text-xl font-black tracking-tight group-hover:text-[#fe51ad] sm:text-2xl">
                  @{b.login}
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-mono text-xs text-white/75 md:justify-end">
                  <img src={`/mascots/${b.persona.mascot}.png`} alt="" className="h-4 w-4 object-contain" />
                  <span className="truncate">{b.persona.type}</span>
                </div>
              </div>
              <div className="ml-auto pl-1 font-wide text-3xl font-black tabular-nums text-[#fe51ad] md:ml-0 md:mr-auto md:pl-0 md:pr-2 sm:text-5xl">
                {bScore}
              </div>
            </Link>
          </div>
        </motion.div>

        {/* 5 Comparison Round Cards */}
        <div className="mt-8 grid gap-5">
          {rounds.map((r, idx) => (
            <motion.article
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + idx * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="border-[3px] border-ink p-4 text-white shadow-[5px_5px_0_var(--ink)] sm:p-6 sm:shadow-[6px_6px_0_var(--ink)]"
              style={{ background: r.bg }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 font-mono text-xs font-extrabold uppercase tracking-[.14em] text-white/90">
                  <span className="bg-[#111] px-2.5 py-1 text-lime">CARD {r.num}</span>
                  <span>{r.title}</span>
                  <span className="hidden text-white/60 sm:inline">· {r.metric}</span>
                </div>
                <span
                  className={`max-w-[58%] truncate rounded-full px-2.5 py-1 text-right font-mono text-[10px] font-black uppercase tracking-[.06em] sm:max-w-none sm:px-3 sm:text-xs sm:tracking-[.08em] ${
                    r.winner === "tie"
                      ? "bg-white/20 text-white"
                      : "border-2 border-[#111] bg-lime text-[#111]"
                  }`}
                >
                  {r.winner === "a"
                    ? `@${a.login} +1`
                    : r.winner === "b"
                      ? `@${b.login} +1`
                      : "Even"}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 items-end gap-4">
                <div>
                  <div className="font-mono text-xs font-bold text-white/75">@{a.login}</div>
                  <div
                    className={`mt-1 font-wide text-4xl font-black leading-none tracking-tight sm:text-5xl ${
                      r.winner === "a" ? "text-lime" : "text-white/85"
                    }`}
                  >
                    {r.aDisplay}
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold text-white/80">{r.aSub}</div>
                </div>

                <div className="text-right">
                  <div className="font-mono text-xs font-bold text-white/75">@{b.login}</div>
                  <div
                    className={`mt-1 font-wide text-4xl font-black leading-none tracking-tight sm:text-5xl ${
                      r.winner === "b" ? "text-lime" : "text-white/85"
                    }`}
                  >
                    {r.bDisplay}
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold text-white/80">{r.bSub}</div>
                </div>
              </div>

              {/* Tug-of-war proportion bar */}
              <div className="mt-4 flex h-3.5 w-full overflow-hidden rounded-full border-2 border-[#111] bg-black/30">
                <motion.div
                  initial={{ width: "50%" }}
                  animate={{ width: `${r.shareA}%` }}
                  transition={{ delay: 0.2 + idx * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={r.winner === "a" ? "bg-lime" : "bg-white/55"}
                />
                <div
                  className={`flex-1 ${r.winner === "b" ? "bg-[#fe51ad]" : "bg-white/20"}`}
                />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footer links to full wraps */}
        <div className="mt-8 flex flex-col items-stretch gap-4 border-[3px] border-ink bg-paper p-4 shadow-[5px_5px_0_var(--ink)] sm:flex-row sm:items-center sm:justify-between sm:p-5 sm:shadow-[6px_6px_0_var(--ink)]">
          <div className="font-display text-lg font-extrabold tracking-tight">
            Explore their full 10-card stories
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/u/${a.login}`}
              className="rounded-full border-2 border-ink bg-lime px-5 py-2.5 text-center font-mono text-xs font-extrabold uppercase tracking-[.08em] text-[#111] shadow-[3px_3px_0_var(--ink)]"
            >
              @{a.login}&apos;s Wrap →
            </Link>
            <Link
              href={`/u/${b.login}`}
              className="rounded-full border-2 border-ink bg-[#fe51ad] px-5 py-2.5 text-center font-mono text-xs font-extrabold uppercase tracking-[.08em] text-[#111] shadow-[3px_3px_0_var(--ink)]"
            >
              @{b.login}&apos;s Wrap →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
