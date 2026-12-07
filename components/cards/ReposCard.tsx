"use client";

import { motion } from "framer-motion";
import { type CardProps, Count, fmt, Rise, Shell, WIDE } from "./shared";

function splitRepo(nameWithOwner: string): [string, string] {
  const idx = nameWithOwner.indexOf("/");
  if (idx === -1) return ["", nameWithOwner];
  return [nameWithOwner.slice(0, idx), nameWithOwner.slice(idx + 1)];
}

export default function ReposCard({ wrap }: CardProps) {
  const repos = wrap.repos;
  const top = repos[0] ?? null;
  const rest = repos.slice(1, 5);
  const countLabel = wrap.repoCount >= 25 ? "25+" : String(wrap.repoCount);
  const [topOwner, topName] = top ? splitRepo(top.name) : ["", "No repositories"];
  const topCommitsSize = top ? Math.min(32, 86 / (Math.max(1, fmt(top.commits).length) * 0.62)) : 24;
  const topSize = Math.min(10, 78 / (Math.max(1, topName.length) * 0.62));
  const yearPct = wrap.totals.commits > 0 && top
    ? Math.min(100, Math.round((top.commits / wrap.totals.commits) * 100))
    : 0;

  return (
    <Shell
      bg="#0077b6"
      renderIntro={(stage) =>
        stage === 0 ? (
          <div className="flex flex-1 flex-col justify-between py-[10cqw]">
            <div className="relative h-[36cqw]">
              {[
                { label: "03", rot: -5, y: 0, bg: "rgba(255,255,255,0.12)" },
                { label: "02", rot: 3, y: 7, bg: "rgba(255,255,255,0.18)" },
                { label: "01", rot: -1, y: 14, bg: "rgba(12,6,12,0.45)" },
              ].map((tab, i) => (
                <motion.div
                  key={tab.label}
                  initial={{ opacity: 0, y: 24, rotate: 0 }}
                  animate={{ opacity: 1, y: 0, rotate: tab.rot }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-[6cqw] flex items-center justify-between rounded-[2.6cqw] border border-white/25 px-[4cqw] py-[3cqw] backdrop-blur-md"
                  style={{ top: `${tab.y}cqw`, background: tab.bg }}
                >
                  <span className="font-mono text-[2.8cqw] font-bold text-white/75">repo / {tab.label}</span>
                  <span className="h-[2.2cqw] w-[14cqw] rounded-full bg-white/25" />
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} text-left text-[8.2cqw] font-extrabold leading-[1.08] tracking-[-.025em] text-white`}
            >
              {wrap.repoCount > 0 ? (
                <>
                  Across <span className="text-lime">{countLabel}</span>{" "}
                  {wrap.repoCount === 1 ? "repo," : "repos,"}
                  <br />
                  you kept shipping.
                </>
              ) : (
                <>
                  Every commit
                  <br />
                  needs a home.
                </>
              )}
            </motion.div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-end justify-end pb-[12cqw] text-right">
            <motion.div
              initial={{ opacity: 0, scale: 1.16, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="mb-[4cqw] border-[.45cqw] border-[#111] bg-lime px-[3.6cqw] py-[1.2cqw] font-mono text-[2.8cqw] font-black uppercase tracking-[.12em] text-[#111] shadow-[.8cqw_.8cqw_0_#111]"
            >
              Home Base
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`${WIDE} text-[8.6cqw] font-black leading-[1.08] tracking-[-.025em] text-[#5ff0d0]`}
            >
              {top ? (
                <>
                  One repo got
                  <br />
                  <span className="text-white">most of your love.</span>
                </>
              ) : (
                <>
                  Here&apos;s where your
                  <br />
                  <span className="text-white">code lived.</span>
                </>
              )}
            </motion.div>
          </div>
        )
      }
    >
      <Rise i={1} className="mt-[4cqw] flex items-center justify-between gap-[2cqw]">
        <div className={`${WIDE} text-[4.3cqw] font-black uppercase leading-[.95] tracking-[-.02em] text-white`}>
          <div>Where you</div>
          <div>shipped</div>
        </div>
        <div className="flex items-center gap-[2.2cqw]">
          <span aria-hidden className="h-[5.8cqw] w-[.45cqw] rotate-[24deg] bg-lime" />
          <span className="font-mono text-[3.1cqw] font-extrabold uppercase tracking-[.04em] text-white">
            {countLabel} {wrap.repoCount === 1 ? "REPO" : "REPOS"}
          </span>
        </div>
      </Rise>

      {top ? (
        <>
          <Rise i={2} className="mt-[2.2cqw]">
            <div
              className={`${WIDE} pr-[2cqw] italic font-black leading-[.86] tracking-[-.04em] text-lime`}
              style={{ fontSize: `${topCommitsSize}cqw` }}
            >
              <Count to={top.commits} />
            </div>

            <div className="mt-[2.2cqw] flex flex-wrap items-center gap-x-[2.2cqw] gap-y-[1cqw]">
              <span className="inline-block -skew-x-12 bg-lime px-[2.4cqw] py-[.55cqw]">
                <span className="inline-block skew-x-12 font-mono text-[2.3cqw] font-black uppercase tracking-[.06em] text-[#111]">
                  #01 HOME BASE
                </span>
              </span>
              {topOwner && (
                <span className="font-mono text-[2.5cqw] font-bold uppercase tracking-[.05em] text-white/90">
                  {topOwner}
                </span>
              )}
              {topOwner && top.language && (
                <span aria-hidden className="h-[2.5cqw] w-[.28cqw] bg-white/40" />
              )}
              {top.language && (
                <span className="font-mono text-[2.5cqw] font-bold uppercase tracking-[.05em] text-white/90">
                  {top.language}
                </span>
              )}
            </div>

            <div
              className={`${WIDE} mt-[1.6cqw] break-words font-black leading-[1.02] tracking-[-.03em] text-white`}
              style={{ fontSize: `${topSize}cqw` }}
            >
              {topName}
            </div>

            <div className="mt-[2cqw] flex flex-wrap items-center gap-x-[2.6cqw] font-mono text-[3cqw] font-medium text-white/85">
              <span>
                <b className={`${WIDE} text-[4.1cqw] font-black text-white`}>{fmt(top.commits)}</b>{" "}
                {top.commits === 1 ? "commit" : "commits"}
              </span>
              {wrap.totals.commits > 0 && (
                <>
                  <span aria-hidden className="h-[3cqw] w-[.28cqw] bg-white/35" />
                  <span>
                    <b className={`${WIDE} text-[4.1cqw] font-black text-white`}>{yearPct}%</b>{" "}
                    of year
                  </span>
                </>
              )}
            </div>

            <div aria-hidden className="mt-[2.4cqw] h-[.55cqw] w-full bg-lime" />
          </Rise>

          {rest.length > 0 && (
            <Rise i={3} className="mt-[1.4cqw] divide-y-[.25cqw] divide-white/20">
              {rest.map((r, i) => {
                const [, name] = splitRepo(r.name);
                return (
                  <div
                    key={r.name}
                    className="flex items-baseline justify-between gap-[2cqw] py-[2.4cqw]"
                  >
                    <div className="flex min-w-0 items-baseline gap-[2.4cqw]">
                      <span className="shrink-0 font-mono text-[3cqw] font-black text-lime">
                        #0{i + 2}
                      </span>
                      <span className={`${WIDE} truncate text-[3.8cqw] font-extrabold tracking-[-.01em] text-white`}>
                        {name}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-[1.8cqw] font-mono text-[2.6cqw]">
                      {r.language && (
                        <>
                          <span className="text-white/75">{r.language}</span>
                          <span aria-hidden className="h-[2.4cqw] w-[.25cqw] bg-white/30" />
                        </>
                      )}
                      <span className="text-white/85">
                        <b className="font-black text-white">{fmt(r.commits)}</b>{" "}
                        {r.commits === 1 ? "commit" : "commits"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </Rise>
          )}
        </>
      ) : (
        <Rise i={2} className="mt-[8cqw] border-l-[1.2cqw] border-lime pl-[4cqw] font-mono text-[3.6cqw] font-bold text-white">
          No public repository commits found this year.
        </Rise>
      )}

      <Rise i={5} className="mt-auto pt-[3cqw] flex items-center gap-[3.5cqw]">
        <span aria-hidden className="h-[10.5cqw] w-[2.8cqw] shrink-0 -skew-x-[18deg] bg-lime" />
        <p className="text-[3.5cqw] font-medium leading-[1.3] text-white/95">
          {top
            ? rest.length === 0
              ? (
                <>
                  100% locked in on <b className="font-black text-lime">{topName}</b> this year.
                </>
              )
              : (
                <>
                  {topName} led your {countLabel} active repos with{" "}
                  <b className="font-black text-lime">
                    {fmt(top.commits)} {top.commits === 1 ? "commit" : "commits"}.
                  </b>
                </>
              )
            : "Try another year or check back after your next push."}
        </p>
      </Rise>
    </Shell>
  );
}

