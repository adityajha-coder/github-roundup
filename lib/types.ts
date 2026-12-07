export type Mascot =
  | "owl" | "bird" | "cat" | "reviewer" | "fox" | "robot" | "octopus"
  | "raccoon" | "ladybug" | "wolf" | "chameleon" | "hare" | "sprout";

export type Wrap = {
  login: string;
  name: string | null;
  avatarUrl: string;
  year: number;
  totals: { contributions: number; commits: number; prs: number; issues: number; reviews: number };
  percentile: number; // rough benchmark, not real population data
  calendar: { date: string; count: number; weekday: number }[];
  months: number[]; // contributions per month
  busiest: { date: string; count: number };
  streak: { longest: number; start: string; end: string };
  weekdays: number[]; // Sunday..Saturday
  weekendShare: number; // 0..1
  hours: number[]; // 24 buckets, from sampled commits
  peakHour: number;
  hasHours: boolean;
  languages: { name: string; share: number; commits: number }[];
  repos: { name: string; commits: number; language: string | null }[];
  repoCount: number; // repos with commits (top 25 by activity)
  code: { additions: number; deletions: number; sampled: number };
  messages: {
    topWord: string;
    topWordCount: number;
    words: string[];
    fixCount: number;
    standout: { text: string; date: string; repo: string } | null;
  };
  persona: { type: string; mascot: Mascot; reasons: string[] };
  twins: {
    handle: string;
    mascot: Mascot;
    match: number;
    peakHour: number;
    topLang: string;
    commits: number;
    streak: number;
    shared: string[];
  }[];
};
