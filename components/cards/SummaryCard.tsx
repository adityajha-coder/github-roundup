"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { getSummaryTheme, renderSummaryPng } from "@/lib/export";
import { Avatar, type CardProps, dateLabel, fmt, hour, Pill, Rise, Shell, Tile, WIDE } from "./shared";

const SUMMARY_BGS = [
  { name: "Soft white", hex: "#f5f2eb" },
  { name: "Sample blue", hex: "#323efe" },
  { name: "Crimson", hex: "#e63946" },
  { name: "Sample pink", hex: "#fe51ad" },
  { name: "Parrot green", hex: "#3cd155" },
] as const;

export default function SummaryCard({ wrap, onReplay }: CardProps) {
  const [bg, setBg] = useState("#0b0708");
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const theme = getSummaryTheme(bg);
  const mxM = Math.max(1, ...wrap.months);
  const top = wrap.languages[0]?.name ?? "n/a";
  const repo = wrap.repos[0]?.name.split("/")[1] ?? "n/a";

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
          return;
        }
      }
      if (navigator.share) {
        await navigator.share({ title, url });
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
      <Pill color={theme.pill}>@{wrap.login} / {wrap.year}</Pill>
      <Rise i={1} className="mt-[4cqw] flex items-center gap-[3cqw]">
        <div className="min-w-0 flex-1">
          <div className="font-mono text-[3.2cqw]" style={{ color: theme.sub }}>GitHub-RoundUp</div>
          <div
            className={`${WIDE} ${theme.holoTitle ? "holotxt" : ""} mt-[2cqw] text-[8cqw] font-black leading-[1.05] tracking-[-.02em]`}
            style={!theme.holoTitle ? { color: theme.titleColor } : undefined}
          >
            {wrap.persona.type}
          </div>
        </div>
        <Avatar src={wrap.avatarUrl} login={wrap.login} size="24cqw" />
      </Rise>
      <Rise i={2} className="mt-[3.5cqw] grid grid-cols-2 gap-[2cqw]">
        <Tile label="Contributions" value={fmt(wrap.totals.contributions)} color={theme.values.contributions} labelColor={theme.labelColor} tileBg={theme.tileBg} className="col-span-2">
          <div className="absolute bottom-[2.4cqw] right-[3cqw] flex h-[11cqw] w-[36cqw] items-end gap-[.5cqw]">
            {wrap.months.map((v, k) => (
              <div key={k} className="flex-1 rounded-t-[.6cqw]" style={{ height: `${Math.max(8, (v / mxM) * 100)}%`, background: `hsl(${k * 28 + 330} 95% 62%)` }} />
            ))}
          </div>
        </Tile>
        <Tile label="Peak hour (UTC)" value={wrap.hasHours ? hour(wrap.peakHour) : "n/a"} color={theme.values.peakHour} labelColor={theme.labelColor} tileBg={theme.tileBg} />
        <Tile label="Streak" value={`${wrap.streak.longest} days`} color={theme.values.streak} labelColor={theme.labelColor} tileBg={theme.tileBg} />
        <Tile label="Top language" value={top} color={theme.values.topLang} labelColor={theme.labelColor} tileBg={theme.tileBg} small />
        <Tile label="Top repo" value={repo} color={theme.values.topRepo} labelColor={theme.labelColor} tileBg={theme.tileBg} small />
        <Tile
          label="Busiest day"
          value={<>{dateLabel(wrap.busiest.date)} <span className="font-mono text-[3cqw] font-normal" style={{ color: theme.values.busiestSub }}>{wrap.busiest.count} contributions</span></>}
          color={theme.values.busiest}
          labelColor={theme.labelColor}
          tileBg={theme.tileBg}
          className="col-span-2"
        />
      </Rise>
      <Rise i={4} className="mt-auto flex flex-col items-center gap-[3.5cqw] pt-[3cqw]">
        <div className="glass flex items-center justify-center gap-[2.4cqw] rounded-full px-[3.2cqw] py-[1.8cqw]">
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
                className={`h-[6.2cqw] w-[6.2cqw] rounded-full border-[.45cqw] transition-transform ${active ? "scale-110 border-lime" : "border-white/50"}`}
                style={{ background: c.hex }}
              />
            );
          })}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-[2.5cqw]">
          <button data-act="save" type="button" onClick={save} disabled={saving} className="glass rounded-full px-[4.8cqw] py-[2.4cqw] font-mono text-[3.1cqw] font-extrabold text-white disabled:opacity-60">
            {saving ? "Saving…" : "Save"}
          </button>
          <button data-act="share" type="button" onClick={share} className="rounded-full bg-lime px-[5cqw] py-[2.4cqw] font-mono text-[3.1cqw] font-extrabold text-[#111] shadow-[.6cqw_.6cqw_0_#111]">
            {copied ? "Link copied" : "Share"}
          </button>
          <button data-act="replay" type="button" onClick={onReplay} className="glass rounded-full px-[4.8cqw] py-[2.4cqw] font-mono text-[3.1cqw] font-extrabold text-white">
            Replay
          </button>
        </div>
      </Rise>
    </Shell>
  );
}
