"use client";

import { motion } from "framer-motion";
import { type CardProps, fmt, Rise, Shell, WIDE } from "./shared";

const ACCENTS = ["#5ff0d0", "#ff4fa3", "#ffc24a", "#ff8a6b"];

function splitRepo(nameWithOwner: string): [string, string] {
  const idx = nameWithOwner.indexOf("/");
  if (idx === -1) return ["", nameWithOwner];
  return [nameWithOwner.slice(0, idx), nameWithOwner.slice(idx + 1)];
}

export default function ReposCard({ wrap }: CardProps) {
  const repos = wrap.repos;
  const top = repos[0] ?? null;
  const rest = repos.slice(1, 5);
  const mx = Math.max(1, top?.commits ?? 1);
  const countLabel = wrap.repoCount >= 25 ? "25+" : String(wrap.repoCount);
  const [topOwner, topName] = top ? splitRepo(top.name) : ["", "No repositories"];
  const topSize = Math.min(8.6, 68 / (Math.max(1, topName.length) * 0.58));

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
      <Rise i={1} className="mt-[2cqw] flex items-center justify-between gap-[2cqw]">
        <span className="font-mono text-[2.6cqw] font-bold uppercase tracking-[.14em] text-white/80">
          Where you shipped
        </span>
        <span className="rounded-full bg-lime px-[2.8cqw] py-[.8cqw] font-mono text-[2.5cqw] font-extrabold text-[#111]">
          {countLabel} {wrap.repoCount === 1 ? "REPO" : "REPOS"}
        </span>
      </Rise>

      {top ? (
        <>
          <Rise i={2} className="glass mt-[3.6cqw] rounded-[3.4cqw] px-[4.2cqw] py-[3.8cqw]">
            <div className="flex items-center justify-between gap-[2cqw]">
              <span className="font-mono text-[2.5cqw] font-bold uppercase tracking-[.12em] text-white/65">
                #01 Top Repo {topOwner ? `· ${topOwner}` : ""}
              </span>
              {top.language && (
                <span className="rounded-full border border-white/25 bg-white/10 px-[2.4cqw] py-[.5cqw] font-mono text-[2.3cqw] font-bold text-white">
                  {top.language}
                </span>
              )}
            </div>
            <div
              className={`${WIDE} mt-[2.2cqw] truncate font-black leading-[1.08] tracking-[-.02em] text-lime`}
              style={{ fontSize: `${topSize}cqw` }}
            >
              {topName}
            </div>
            <div className="mt-[2.8cqw] flex items-baseline justify-between font-mono text-[3.2cqw] text-white/90">
              <span>
                <b className={`${WIDE} text-[5.4cqw] font-black text-white`}>{fmt(top.commits)}</b> commits
              </span>
              {wrap.totals.commits > 0 && (
                <span className="text-[2.6cqw] text-white/70">
                  {Math.min(100, Math.round((top.commits / wrap.totals.commits) * 100))}% of year
                </span>
              )}
            </div>
            <div className="mt-[2.2cqw] h-[1.4cqw] w-full overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full rounded-full bg-lime"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.3, duration: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
              />
            </div>
          </Rise>

          {rest.length > 0 && (
            <Rise i={3} className="glass mt-[3.6cqw] rounded-[3.2cqw] px-[3.8cqw] py-[1cqw]">
              <div className="divide-y divide-white/15">
                {rest.map((r, i) => {
                  const [, name] = splitRepo(r.name);
                  const color = ACCENTS[i % ACCENTS.length];
                  return (
                    <div key={r.name} className="py-[2.5cqw]">
                      <div className="flex items-baseline justify-between gap-[2cqw]">
                        <div className="flex min-w-0 items-center gap-[2cqw]">
                          <span
                            className="h-[2cqw] w-[2cqw] flex-none rounded-[.5cqw]"
                            style={{ background: color }}
                          />
                          <span className="font-mono text-[2.5cqw] font-bold text-white/60">0{i + 2}</span>
                          <span className={`${WIDE} truncate text-[4cqw] font-extrabold text-white`}>
                            {name}
                          </span>
                        </div>
                        <div className="flex flex-none items-baseline gap-[1.8cqw] font-mono">
                          {r.language && <span className="text-[2.3cqw] text-white/60">{r.language}</span>}
                          <span className="text-[3.2cqw] font-bold text-white">{fmt(r.commits)}</span>
                        </div>
                      </div>
                      <div className="mt-[1.5cqw] h-[1cqw] w-full overflow-hidden rounded-full bg-white/15">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(6, (r.commits / mx) * 100)}%` }}
                          transition={{ delay: 0.45 + i * 0.08, duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Rise>
          )}
        </>
      ) : (
        <Rise i={2} className="glass mt-[6cqw] rounded-[3.2cqw] px-[4cqw] py-[5cqw] font-mono text-[3.4cqw] text-white/85">
          No public repository commits found this year.
        </Rise>
      )}

      <Rise i={5} className="mt-auto pt-[3cqw] font-mono text-[3cqw] text-white/85">
        {top
          ? rest.length === 0
            ? `100% locked in on ${topName} this year.`
            : `${topName} led your year with ${fmt(top.commits)} commits.`
          : "Try another year or check back after your next push."}
      </Rise>
    </Shell>
  );
}

