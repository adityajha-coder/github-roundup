import type { Wrap } from "./types";

export type RoundWinner = "a" | "b" | "tie";

export type VersusRound = {
  id: "contributions" | "commits" | "streak" | "collab" | "languages";
  num: string;
  title: string;
  metric: string;
  bg: string;
  accent: string;
  aVal: number;
  bVal: number;
  aDisplay: string;
  bDisplay: string;
  aSub: string;
  bSub: string;
  winner: RoundWinner;
  shareA: number;
};

export type VersusResult = {
  a: Wrap;
  b: Wrap;
  rounds: VersusRound[];
  aScore: number;
  bScore: number;
  ties: number;
  winner: RoundWinner;
  headline: string;
  subline: string;
};

const fmt = (n: number) => n.toLocaleString("en-US");

function dateShort(s: string): string {
  if (!s) return "n/a";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const m = Number(s.slice(5, 7)) - 1;
  const d = Number(s.slice(8, 10));
  return `${months[m] ?? ""} ${d}`.trim();
}

function buildRound(
  base: Omit<VersusRound, "winner" | "shareA">,
): VersusRound {
  const { aVal, bVal } = base;
  const winner: RoundWinner = aVal > bVal ? "a" : bVal > aVal ? "b" : "tie";
  const sum = aVal + bVal;
  const shareA = sum > 0 ? Math.max(8, Math.min(92, Math.round((aVal / sum) * 100))) : 50;
  return { ...base, winner, shareA };
}

function activeDayCount(w: Wrap): number {
  return w.calendar.filter((d) => d.count > 0).length;
}

function langTotal(w: Wrap): number {
  return w.languageCount ?? w.languages.length;
}

function topLangLabel(w: Wrap): string {
  const top = w.languages[0];
  return top ? `Top: ${top.name} (${top.share}%)` : "No primary language";
}

/** Compares two GitHub RoundUps across 5 head-to-head cards and determines the match winner. */
export function compareWraps(a: Wrap, b: Wrap): VersusResult {
  const rounds: VersusRound[] = [
    buildRound({
      id: "contributions",
      num: "01",
      title: "Total Output",
      metric: "Yearly Contributions",
      bg: "#323efe",
      accent: "#c6ff3a",
      aVal: a.totals.contributions,
      bVal: b.totals.contributions,
      aDisplay: fmt(a.totals.contributions),
      bDisplay: fmt(b.totals.contributions),
      aSub: a.busiest.count > 0 ? `Peak: ${fmt(a.busiest.count)} on ${dateShort(a.busiest.date)}` : "No peak day",
      bSub: b.busiest.count > 0 ? `Peak: ${fmt(b.busiest.count)} on ${dateShort(b.busiest.date)}` : "No peak day",
    }),
    buildRound({
      id: "commits",
      num: "02",
      title: "Ship Engine",
      metric: "Commits Shipped",
      bg: "#0077b6",
      accent: "#c6ff3a",
      aVal: a.totals.commits,
      bVal: b.totals.commits,
      aDisplay: fmt(a.totals.commits),
      bDisplay: fmt(b.totals.commits),
      aSub: `${a.repoCount} active ${a.repoCount === 1 ? "repo" : "repos"}`,
      bSub: `${b.repoCount} active ${b.repoCount === 1 ? "repo" : "repos"}`,
    }),
    buildRound({
      id: "streak",
      num: "03",
      title: "Endurance",
      metric: "Longest Streak",
      bg: "#0b635c",
      accent: "#c6ff3a",
      aVal: a.streak.longest,
      bVal: b.streak.longest,
      aDisplay: `${fmt(a.streak.longest)}d`,
      bDisplay: `${fmt(b.streak.longest)}d`,
      aSub: `${fmt(activeDayCount(a))} active days`,
      bSub: `${fmt(activeDayCount(b))} active days`,
    }),
    buildRound({
      id: "collab",
      num: "04",
      title: "Collaboration",
      metric: "PRs + Reviews",
      bg: "#c2410c",
      accent: "#c6ff3a",
      aVal: a.totals.prs + a.totals.reviews,
      bVal: b.totals.prs + b.totals.reviews,
      aDisplay: fmt(a.totals.prs + a.totals.reviews),
      bDisplay: fmt(b.totals.prs + b.totals.reviews),
      aSub: `${fmt(a.totals.prs)} PRs · ${fmt(a.totals.reviews)} reviews`,
      bSub: `${fmt(b.totals.prs)} PRs · ${fmt(b.totals.reviews)} reviews`,
    }),
    buildRound({
      id: "languages",
      num: "05",
      title: "Language Stack",
      metric: "Languages Used",
      bg: "#5b21b6",
      accent: "#c6ff3a",
      aVal: langTotal(a),
      bVal: langTotal(b),
      aDisplay: fmt(langTotal(a)),
      bDisplay: fmt(langTotal(b)),
      aSub: topLangLabel(a),
      bSub: topLangLabel(b),
    }),
  ];

  const aScore = rounds.filter((r) => r.winner === "a").length;
  const bScore = rounds.filter((r) => r.winner === "b").length;
  const ties = rounds.length - aScore - bScore;
  const winner: RoundWinner = aScore > bScore ? "a" : bScore > aScore ? "b" : "tie";

  const headline =
    winner === "a"
      ? `${a.login} wins ${aScore}-${bScore}`
      : winner === "b"
        ? `${b.login} wins ${bScore}-${aScore}`
        : `Draw ${aScore}-${bScore}`;

  const subline = `${a.persona.type} vs ${b.persona.type}`;

  return { a, b, rounds, aScore, bScore, ties, winner, headline, subline };
}

