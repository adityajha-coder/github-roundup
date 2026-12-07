import type { Mascot, Wrap } from "./types";

const LANGS = ["TypeScript", "JavaScript", "Python", "Rust", "Go", "Java", "C++"];

type Peer = {
  handle: string;
  mascot: Mascot;
  peakHour: number;
  topLang: string;
  commits: number;
  streak: number;
  langs: number[]; // share per LANGS entry, 0..1
  night: number; // share of commits 22:00-04:59
  weekend: number; // share of activity on weekends
};

// SAMPLE POOL with made-up profiles.
// Replace with real, opted-in users stored in your database (see README).
const POOL: Peer[] = [
  { handle: "night_kai", mascot: "cat", peakHour: 0, topLang: "TypeScript", commits: 1171, streak: 41, langs: [0.52, 0.12, 0.04, 0.2, 0.1, 0, 0], night: 0.55, weekend: 0.24 },
  { handle: "rustybyte", mascot: "fox", peakHour: 22, topLang: "Rust", commits: 980, streak: 28, langs: [0.15, 0.05, 0.1, 0.55, 0.1, 0, 0], night: 0.48, weekend: 0.3 },
  { handle: "merge_queen", mascot: "octopus", peakHour: 15, topLang: "TypeScript", commits: 1420, streak: 63, langs: [0.4, 0.3, 0.1, 0.05, 0.05, 0.1, 0], night: 0.08, weekend: 0.1 },
  { handle: "pixel_mara", mascot: "owl", peakHour: 23, topLang: "Python", commits: 760, streak: 19, langs: [0.05, 0.1, 0.6, 0, 0.05, 0, 0.05], night: 0.5, weekend: 0.35 },
  { handle: "gopher_sam", mascot: "raccoon", peakHour: 10, topLang: "Go", commits: 890, streak: 35, langs: [0.1, 0.05, 0.1, 0.1, 0.55, 0.1, 0], night: 0.12, weekend: 0.2 },
];

function cosine(a: number[], b: number[]) {
  let d = 0, x = 0, y = 0;
  for (let i = 0; i < a.length; i++) {
    d += a[i] * b[i];
    x += a[i] * a[i];
    y += b[i] * b[i];
  }
  return x && y ? d / Math.sqrt(x * y) : 0;
}

export function findTwins(w: Omit<Wrap, "twins">): Wrap["twins"] {
  const sum = w.hours.reduce((a, b) => a + b, 0) || 1;
  const night = [22, 23, 0, 1, 2, 3, 4].reduce((a, h) => a + w.hours[h], 0) / sum;
  const langs = LANGS.map((l) => (w.languages.find((x) => x.name === l)?.share ?? 0) / 100);
  const me = [...langs, night, w.weekendShare];
  const mine = new Set(w.languages.map((l) => l.name));

  return POOL.map((p) => {
    const c = cosine(me, [...p.langs, p.night, p.weekend]);
    return {
      handle: p.handle,
      mascot: p.mascot,
      match: Math.max(40, Math.min(99, Math.round(c * 100))),
      peakHour: p.peakHour,
      topLang: p.topLang,
      commits: p.commits,
      streak: p.streak,
      shared: LANGS.filter((l, i) => p.langs[i] > 0.05 && mine.has(l)),
    };
  })
    .sort((a, b) => b.match - a.match)
    .slice(0, 3);
}
