"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { getSummaryTheme, renderSummaryPng } from "@/lib/export";
import { isValidLogin, normalizeLogin } from "@/lib/validate";
import { track } from "@/lib/analytics";
import { Avatar, type CardProps, dateLabel, fmt, hour, Pill, Rise, Shell, Tile, WIDE } from "./shared";

const SUMMARY_BGS = [
  { name: "Soft white", hex: "#f5f2eb" },
  { name: "Sample blue", hex: "#323efe" },
  { name: "Crimson", hex: "#e63946" },
  { name: "Sample pink", hex: "#fe51ad" },
  { name: "Parrot green", hex: "#3cd155" },
] as const;

export default function SummaryCard({ wrap, onReplay }: CardProps) {
  const router = useRouter();
  const [bg, setBg] = useState("#0b0708");
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [vsOpen, setVsOpen] = useState(false);
  const [friend, setFriend] = useState("");
  const [vsErr, setVsErr] = useState("");
  const [vsBusy, setVsBusy] = useState(false);
  const theme = getSummaryTheme(bg);
  const mxM = Math.max(1, ...wrap.months);
  const top = wrap.languages[0]?.name ?? "n/a";
  const repo = wrap.repos[0]?.name.split("/")[1] ?? "n/a";
  const days = wrap.calendar;
  const activeDays = days.filter((d) => d.count > 0).length;
  const startPad = days[0]?.weekday ?? 0;
  const cols = days.length > 0 ? Math.max(1, Math.floor((startPad + days.length - 1) / 7) + 1) : 53;
  const mxCal = Math.max(1, ...days.map((d) => d.count));

  const save = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const blob = await renderSummaryPng(wrap, bg);
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `github-roundup-${wrap.login}-${wrap.year}.png`;
      a.click();
      track("poster_saved", { username: wrap.login, theme: bg });
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } finally {
      setSaving(false);
    }
  };

  const share = async () => {
    const url = window.location.href;
    const title = `@${wrap.login}'s ${wrap.year} on GitHub`;
    const copyLink = async () => {
      try {
        if (!navigator.clipboard?.writeText) return;
        await navigator.clipboard.writeText(url);
        setCopied(true);
        track("wrap_shared", { kind: "wrap", username: wrap.login, theme: bg });
        setTimeout(() => setCopied(false), 1600);
      } catch {
        // Clipboard access may be blocked in non-secure contexts
      }
    };
    try {
      const blob = await renderSummaryPng(wrap, bg);
      if (blob && typeof File !== "undefined") {
        const file = new File([blob], `github-roundup-${wrap.login}-${wrap.year}.png`, { type: "image/png" });
        if (navigator.canShare?.({ files: [file] })) {
          await navigator.share({ title, url, files: [file] });
          track("wrap_shared", { kind: "wrap", username: wrap.login, theme: bg });
          return;
        }
      }
      if (navigator.share) {
        await navigator.share({ title, url });
        track("wrap_shared", { kind: "wrap", username: wrap.login, theme: bg });
        return;
      }
      await copyLink();
    } catch (e) {
      if ((e as Error)?.name !== "AbortError") await copyLink();
    }
  };

  const frameColor = theme.darkInk ? "#111111" : "#ffffff";

  return (
    <Shell
      bg={bg}
      renderIntro={(stage) => (
        <div className="relative flex flex-1 flex-col items-center justify-center px-[4cqw] text-center">
          <i className="absolute left-0 top-[4cqw] h-[6cqw] w-[6cqw] border-l-[.6cqw] border-t-[.6cqw]" style={{ borderColor: frameColor }} />
          <i className="absolute right-0 top-[4cqw] h-[6cqw] w-[6cqw] border-r-[.6cqw] border-t-[.6cqw]" style={{ borderColor: frameColor }} />
          <i className="absolute bottom-[4cqw] left-0 h-[6cqw] w-[6cqw] border-b-[.6cqw] border-l-[.6cqw]" style={{ borderColor: frameColor }} />
          <i className="absolute bottom-[4cqw] right-0 h-[6cqw] w-[6cqw] border-b-[.6cqw] border-r-[.6cqw]" style={{ borderColor: frameColor }} />
          {stage === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="font-mono text-[3cqw] font-bold uppercase tracking-[.18em]" style={{ color: theme.sub }}>
                @{wrap.login} · {wrap.year}
              </div>
              <div className={`${WIDE} mt-[3cqw] text-[8.4cqw] font-extrabold leading-[1.08]`} style={{ color: theme.titleColor }}>
                That was your
                <br />
                year on GitHub.
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} ${theme.holoTitle ? "holotxt" : ""} text-[9.2cqw] font-black leading-[1.06] tracking-[-.025em]`}
              style={!theme.holoTitle ? { color: theme.titleColor } : undefined}
            >
              Here&apos;s the poster
              <br />
              to prove it.
            </motion.div>
          )}
        </div>
      )}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        className="absolute left-[5cqw] top-[6.4cqw] z-20 h-[6.2cqw] w-[6.2cqw]"
      >
        <rect x="4" y="4" width="56" height="56" rx="14" fill="#111111" stroke="#c6ff3a" strokeWidth="3" />
        <rect x="14" y="14" width="15" height="15" rx="4" fill="#3f8f0f" />
        <rect x="14" y="35" width="15" height="15" rx="4" fill="#7fc41f" />
        <rect x="35" y="35" width="15" height="15" rx="4" fill="#c6ff3a" />
        <path d="M36 27L48 15M48 15H37M48 15V26" stroke="#c6ff3a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Pill color={theme.pill} className="mt-[4cqw]">@{wrap.login} / {wrap.year}</Pill>
      <Rise i={1} className="mt-[2.4cqw] flex items-center gap-[3cqw]">
        <div className="min-w-0 flex-1">
          <div className="font-mono text-[3cqw]" style={{ color: theme.sub }}>git-roundup.vercel.app</div>
          <div
            className={`${WIDE} ${theme.holoTitle ? "holotxt" : ""} mt-[1.4cqw] text-[7.2cqw] font-black leading-[1.04] tracking-[-.02em]`}
            style={!theme.holoTitle ? { color: theme.titleColor } : undefined}
          >
            {wrap.persona.type}
          </div>
        </div>
        <Avatar src={wrap.avatarUrl} login={wrap.login} size="20cqw" />
      </Rise>
      <Rise i={2} className="mt-[2.6cqw] grid grid-cols-2 gap-[1.6cqw]">
        <Tile label="Contributions" value={fmt(wrap.totals.contributions)} color={theme.values.contributions} labelColor={theme.labelColor} tileBg={theme.tileBg} className="col-span-2 !py-[1.9cqw]">
          <div className="absolute bottom-[2cqw] right-[3cqw] flex h-[10cqw] w-[35cqw] items-end gap-[.5cqw]">
            {wrap.months.map((v, k) => (
              <div key={k} className="flex-1 rounded-t-[.6cqw]" style={{ height: `${Math.max(8, (v / mxM) * 100)}%`, background: `hsl(${k * 28 + 330} 95% 62%)` }} />
            ))}
          </div>
        </Tile>
        <Tile label="Peak hour (UTC)" value={wrap.hasHours ? hour(wrap.peakHour) : "n/a"} color={theme.values.peakHour} labelColor={theme.labelColor} tileBg={theme.tileBg} className="!py-[1.9cqw]" />
        <Tile label="Streak" value={`${wrap.streak.longest} ${wrap.streak.longest === 1 ? "day" : "days"}`} color={theme.values.streak} labelColor={theme.labelColor} tileBg={theme.tileBg} className="!py-[1.9cqw]" />
        <Tile label="Top language" value={top} color={theme.values.topLang} labelColor={theme.labelColor} tileBg={theme.tileBg} className="!py-[1.9cqw]" small />
        <Tile label="Top repo" value={repo} color={theme.values.topRepo} labelColor={theme.labelColor} tileBg={theme.tileBg} className="!py-[1.9cqw]" small />
        <Tile
          label="Busiest day"
          value={<>{dateLabel(wrap.busiest.date)} <span className="font-mono text-[2.8cqw] font-normal" style={{ color: theme.values.busiestSub }}>{wrap.busiest.count} {wrap.busiest.count === 1 ? "contribution" : "contributions"}</span></>}
          color={theme.values.busiest}
          labelColor={theme.labelColor}
          tileBg={theme.tileBg}
          className="col-span-2 !py-[1.9cqw]"
          small
        />
        <div className="col-span-2 pt-[1.4cqw]">
          <div className="flex items-center justify-between font-mono text-[2.1cqw] font-bold uppercase tracking-[.08em]" style={{ color: theme.labelColor }}>
            <span>Contribution heatmap</span>
            <span>{fmt(activeDays)} active days</span>
          </div>
          {days.length > 0 && (
            <div
              className="mt-[1.4cqw] grid gap-[.32cqw]"
              style={{
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                gridTemplateRows: "repeat(7, minmax(0, 1fr))",
              }}
            >
              {days.map((d, i) => {
                const slot = startPad + i;
                const level = d.count === 0 ? 0 : Math.min(4, Math.ceil((d.count / mxCal) * 4));
                return (
                  <span
                    key={d.date}
                    className="aspect-square w-full rounded-[.28cqw]"
                    style={{
                      gridColumn: Math.floor(slot / 7) + 1,
                      gridRow: d.weekday + 1,
                      background: theme.heatmap[level],
                    }}
                  />
                );
              })}
            </div>
          )}
        </div>
      </Rise>
      <Rise i={4} className="relative mt-auto flex flex-col items-center gap-[2.4cqw] pt-[2cqw]">
        <AnimatePresence>
          {vsOpen && (
            <motion.form
              data-act="vs-form"
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onPointerDown={(e) => e.stopPropagation()}
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                if (vsBusy) return;
                const opp = normalizeLogin(friend);
                if (!opp) return setVsErr("Enter a friend's GitHub username.");
                if (!isValidLogin(opp)) return setVsErr("Invalid GitHub username.");
                if (opp.toLowerCase() === wrap.login.toLowerCase()) {
                  return setVsErr("Pick a different username than yours.");
                }
                setVsErr("");
                setVsBusy(true);
                track("vs_searched", { userA: wrap.login, userB: opp, source: "summary_card" });
                router.push(`/vs/${wrap.login}/${opp}`);
              }}
              noValidate
              className="absolute bottom-full left-0 right-0 z-30 mb-[2.2cqw] rounded-[3.2cqw] border-[.45cqw] border-[#111] bg-[#111] p-[3.2cqw] text-white shadow-[.9cqw_.9cqw_0_#c6ff3a]"
            >
              <div className="mb-[2cqw] flex items-center justify-between font-mono text-[2.4cqw] font-extrabold uppercase tracking-[.1em] text-lime">
                <span>5-Card Duel vs Friend</span>
                <button
                  type="button"
                  data-act="vs-close"
                  onClick={() => { setVsOpen(false); setVsErr(""); }}
                  aria-label="Close VS Friend"
                  className="text-white/70 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <div className="flex items-center gap-[1.8cqw] rounded-full border-[.35cqw] border-white/25 bg-white/10 p-[1cqw]">
                <input
                  value={friend}
                  onChange={(e) => { setFriend(e.target.value); if (vsErr) setVsErr(""); }}
                  placeholder="@friend-username"
                  aria-label="Friend GitHub username"
                  autoFocus
                  spellCheck={false}
                  maxLength={80}
                  className="min-w-0 flex-1 bg-transparent px-[2.4cqw] py-[1.2cqw] font-mono text-[2.9cqw] font-bold text-white outline-none placeholder:text-white/45"
                />
                <button
                  type="submit"
                  data-act="vs-go"
                  disabled={vsBusy}
                  className="shrink-0 rounded-full bg-lime px-[3.6cqw] py-[1.4cqw] font-mono text-[2.6cqw] font-black uppercase text-[#111] disabled:opacity-60"
                >
                  {vsBusy ? "Go…" : "VS →"}
                </button>
              </div>
              {vsErr && (
                <p className="mt-[1.4cqw] font-mono text-[2.3cqw] font-bold text-[#ff70b8]">{vsErr}</p>
              )}
            </motion.form>
          )}
        </AnimatePresence>

        <div className="glass flex items-center justify-center gap-[2.2cqw] rounded-full px-[3cqw] py-[1.4cqw]">
          {SUMMARY_BGS.map((c) => {
            const active = bg === c.hex;
            return (
              <button
                key={c.hex}
                type="button"
                data-act="color"
                aria-label={c.name}
                title={c.name}
                onClick={() => setBg(active ? "#0b0708" : c.hex)}
                className={`h-[5.4cqw] w-[5.4cqw] rounded-full border-[.45cqw] transition-transform ${active ? "scale-110 border-lime" : "border-white/50"}`}
                style={{ background: c.hex }}
              />
            );
          })}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-[1.8cqw]">
          <button data-act="save" type="button" onClick={save} disabled={saving} className="glass rounded-full px-[3.4cqw] py-[1.9cqw] font-mono text-[2.7cqw] font-extrabold text-white disabled:opacity-60">
            {saving ? "Saving…" : "Save"}
          </button>
          <button data-act="share" type="button" onClick={share} className="rounded-full bg-lime px-[3.6cqw] py-[1.9cqw] font-mono text-[2.7cqw] font-extrabold text-[#111] shadow-[.55cqw_.55cqw_0_#111]">
            {copied ? "Link copied" : "Share"}
          </button>
          <button
            data-act="vs"
            type="button"
            onClick={() => setVsOpen((o) => !o)}
            className="rounded-full border-[.35cqw] border-[#111] bg-[#fe51ad] px-[3.4cqw] py-[1.65cqw] font-mono text-[2.7cqw] font-black text-[#111] shadow-[.55cqw_.55cqw_0_#111]"
          >
            VS Friend
          </button>
          <button data-act="replay" type="button" onClick={onReplay} className="glass rounded-full px-[3.4cqw] py-[1.9cqw] font-mono text-[2.7cqw] font-extrabold text-white">
            Replay
          </button>
        </div>
      </Rise>
    </Shell>
  );
}
