import type { Mascot, Wrap } from "./types";
import { cached } from "./cache";
import { isValidLogin } from "./validate";

export { isValidLogin };

const API = "https://api.github.com/graphql";
const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const STOP = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "into",
  "this",
  "that",
  "was",
  "are",
  "not",
  "merge",
  "pull",
  "request",
  "branch",
  "main",
  "master",
]);

export class GhError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type GqlErrorItem = { type?: string; message?: string };
type GqlResponse<T> = { data?: T; errors?: GqlErrorItem[] };

type Q1Result = {
  user: {
    id: string;
    login: string;
    name: string | null;
    avatarUrl: string;
    contributionsCollection: {
      totalCommitContributions: number;
      totalIssueContributions: number;
      totalPullRequestContributions: number;
      totalPullRequestReviewContributions: number;
      contributionCalendar: {
        totalContributions: number;
        weeks: {
          contributionDays: {
            date: string;
            contributionCount: number;
            weekday: number;
          }[];
        }[];
      };
      commitContributionsByRepository: {
        repository: {
          nameWithOwner: string;
          primaryLanguage: { name: string } | null;
        };
        contributions: { totalCount: number };
      }[];
    };
  } | null;
};

type CommitNode = {
  committedDate: string;
  message: string;
  additions: number;
  deletions: number;
};
type Q2Result = {
  repository: {
    defaultBranchRef: {
      target: { history?: { nodes?: CommitNode[] } } | null;
    } | null;
  } | null;
};
type SampledCommit = CommitNode & { repo: string };

async function gql<T>(
  query: string,
  variables: Record<string, unknown>,
): Promise<T> {
  const token = process.env.GITHUB_TOKEN;
  if (!token)
    throw new GhError(500, "Server is missing GITHUB_TOKEN. See README.");
  const res = await fetch(API, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });
  if (res.status === 401)
    throw new GhError(500, "GITHUB_TOKEN was rejected by GitHub.");
  if (res.status === 403 || res.status === 429)
    throw new GhError(429, "GitHub rate limit hit. Try again soon.");
  if (!res.ok) throw new GhError(502, `GitHub API returned ${res.status}.`);
  const json = (await res.json()) as GqlResponse<T>;
  const hasNotFound = json.errors?.some((e) => e.type === "NOT_FOUND");
  if (hasNotFound && !(json.data as { user?: unknown } | undefined)?.user) {
    throw new GhError(404, "User not found.");
  }
  if (json.errors && !json.data)
    throw new GhError(502, json.errors[0]?.message ?? "GitHub error.");
  if (!json.data) throw new GhError(502, "GitHub returned an empty response.");
  return json.data;
}

const Q1 = `query($login:String!,$from:DateTime!,$to:DateTime!){
  user(login:$login){
    id login name avatarUrl
    contributionsCollection(from:$from,to:$to){
      totalCommitContributions totalIssueContributions
      totalPullRequestContributions totalPullRequestReviewContributions
      contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionCount weekday } } }
      commitContributionsByRepository(maxRepositories:25){
        repository{ nameWithOwner primaryLanguage{ name } }
        contributions(first:1){ totalCount }
      }
    }
  }
}`;

const Q2 = `query($owner:String!,$name:String!,$id:ID!,$since:GitTimestamp!,$until:GitTimestamp!){
  repository(owner:$owner,name:$name){
    defaultBranchRef{ target{ ... on Commit{
      history(author:{id:$id},since:$since,until:$until,first:100){ nodes{ committedDate message additions deletions } }
    } } }
  }
}`;

const hourLabel = (h: number) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
const pctOf = (n: number) =>
  n < 50
    ? 20
    : n < 200
      ? 50
      : n < 500
        ? 70
        : n < 1000
          ? 85
          : n < 2000
            ? 93
            : 97;
const parseUtcHour = (iso: string): number | null => {
  const hr = Number(String(iso).slice(11, 13));
  return Number.isInteger(hr) && hr >= 0 && hr < 24 ? hr : null;
};

async function fetchWrap(login: string, year: number): Promise<Wrap> {
  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;
  const d = await gql<Q1Result>(Q1, { login, from, to });
  const u = d?.user;
  if (!u) throw new GhError(404, "User not found.");
  const cc = u.contributionsCollection;

  // Calendar-based stats
  const calendar = cc.contributionCalendar.weeks
    .flatMap((w) => w.contributionDays)
    .filter((x) => x.date.startsWith(String(year)))
    .map((x) => ({
      date: x.date,
      count: x.contributionCount,
      weekday: x.weekday,
    }));
  const months: number[] = Array(12).fill(0);
  const weekdays: number[] = Array(7).fill(0);
  let busiest = { date: `${year}-01-01`, count: 0 };
  let run = 0,
    runStart = "";
  let streak = { longest: 0, start: "", end: "" };
  for (const x of calendar) {
    months[+x.date.slice(5, 7) - 1] += x.count;
    weekdays[x.weekday] += x.count;
    if (x.count > busiest.count) busiest = { date: x.date, count: x.count };
    if (x.count > 0) {
      if (!run) runStart = x.date;
      run++;
      if (run > streak.longest)
        streak = { longest: run, start: runStart, end: x.date };
    } else run = 0;
  }
  const wkSum = weekdays.reduce((a, b) => a + b, 0) || 1;
  const weekendShare = (weekdays[0] + weekdays[6]) / wkSum;

  // Repos and languages (weighted by commit contributions)
  const repoRows = cc.commitContributionsByRepository
    .map((r) => ({
      name: r.repository.nameWithOwner,
      commits: r.contributions.totalCount,
      language: r.repository.primaryLanguage?.name ?? null,
    }))
    .sort((a, b) => b.commits - a.commits);
  const langMap = new Map<string, number>();
  let langTotal = 0;
  for (const r of repoRows) {
    if (r.language) {
      langMap.set(r.language, (langMap.get(r.language) ?? 0) + r.commits);
      langTotal += r.commits;
    }
  }
  const languages = Array.from(langMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, commits]) => ({
      name,
      commits,
      share: langTotal ? Math.round((commits / langTotal) * 100) : 0,
    }));

  // Commit sampling for hours, messages and lines (default branch, top 6 repos, up to 100 commits each)
  const sampled = await Promise.all(
    repoRows.slice(0, 6).map(async (r) => {
      const [owner, name] = r.name.split("/");
      try {
        const h = await gql<Q2Result>(Q2, {
          owner,
          name,
          id: u.id,
          since: from,
          until: to,
        });
        return (
          h?.repository?.defaultBranchRef?.target?.history?.nodes ?? []
        ).map((n) => ({ ...n, repo: r.name }));
      } catch {
        return [];
      }
    }),
  );
  const commits: SampledCommit[] = sampled.flat();

  const hours: number[] = Array(24).fill(0);
  let additions = 0,
    deletions = 0,
    fixCount = 0;
  const freq = new Map<string, number>();
  for (const c of commits) {
    const hr = parseUtcHour(c.committedDate);
    if (hr !== null) hours[hr]++;
    additions += c.additions || 0;
    deletions += c.deletions || 0;
    const first = String(c.message).split("\n")[0].toLowerCase();
    if (/^fix/.test(first)) fixCount++;
    for (const w of first.match(/[a-z]{3,}/g) ?? [])
      if (!STOP.has(w)) freq.set(w, (freq.get(w) ?? 0) + 1);
  }
  const hasHours = commits.length > 0;
  const peakHour = hours.indexOf(Math.max(...hours));
  const topWords = Array.from(freq.entries()).sort((a, b) => b[1] - a[1]);

  const night = commits.filter((c) => {
    const hr = parseUtcHour(c.committedDate);
    return (
      hr !== null &&
      (hr >= 22 || hr <= 4) &&
      String(c.message).trim().length > 3
    );
  });
  const pool = (night.length ? night : commits).filter((c) =>
    String(c.message).trim(),
  );
  pool.sort((a, b) => String(a.message).length - String(b.message).length);
  const pick = pool[0];

  const totalContribs = cc.contributionCalendar.totalContributions;
  const base: Omit<Wrap, "persona"> = {
    login: u.login,
    name: u.name,
    avatarUrl: u.avatarUrl,
    year,
    totals: {
      contributions: totalContribs,
      commits: cc.totalCommitContributions,
      prs: cc.totalPullRequestContributions,
      issues: cc.totalIssueContributions,
      reviews: cc.totalPullRequestReviewContributions,
    },
    percentile: pctOf(totalContribs),
    calendar,
    months,
    busiest,
    streak,
    weekdays,
    weekendShare,
    hours,
    peakHour,
    hasHours,
    languages,
    languageCount: langMap.size,
    repos: repoRows.slice(0, 5),
    repoCount: repoRows.length,
    code: { additions, deletions, sampled: commits.length },
    messages: {
      topWord: topWords[0]?.[0] ?? "",
      topWordCount: topWords[0]?.[1] ?? 0,
      words: topWords.slice(0, 7).map((x) => x[0]),
      fixCount,
      standout: pick
        ? {
            text: String(pick.message).split("\n")[0].slice(0, 80),
            date: String(pick.committedDate).slice(0, 10),
            repo: pick.repo,
          }
        : null,
    },
  };
  return { ...base, persona: persona(base) };
}

function persona(w: Omit<Wrap, "persona">): Wrap["persona"] {
  const sum = w.hours.reduce((a, b) => a + b, 0) || 1;
  const share = (hs: number[]) => hs.reduce((a, h) => a + w.hours[h], 0) / sum;
  const night = share([22, 23, 0, 1, 2, 3, 4]);
  const early = share([5, 6, 7, 8]);
  const pct = (x: number) => Math.round(x * 100);
  const f = (n: number) => n.toLocaleString("en-US");
  const t = w.totals;
  const ratio = t.prs ? t.reviews / t.prs : t.reviews;
  const topDay = DAYS[w.weekdays.indexOf(Math.max(...w.weekdays))];
  const active = w.calendar.filter((d) => d.count > 0).length;
  const spike = t.contributions ? w.busiest.count / t.contributions : 0;
  const fixShare = w.code.sampled ? w.messages.fixCount / w.code.sampled : 0;
  const P = (type: string, mascot: Mascot, reasons: string[]) => ({
    type,
    mascot,
    reasons,
  });

  // First match wins. Tune thresholds with real data.
  if (t.contributions < 40)
    return P("The Explorer", "sprout", [
      `${t.contributions} contributions so far`,
      `${active} active days`,
      "Every big year starts small",
    ]);
  if (w.hasHours && night > 0.35)
    return P(
      w.code.deletions > w.code.additions
        ? "The Midnight Refactorer"
        : "The Night Owl",
      "owl",
      [
        `${pct(night)}% of commits after 10 PM`,
        `${f(w.code.deletions)} lines deleted vs ${f(w.code.additions)} added`,
        `Peak hour: ${hourLabel(w.peakHour)}`,
      ],
    );
  if (w.hasHours && early > 0.3)
    return P("The Early Bird", "bird", [
      `${pct(early)}% of commits between 5 and 9 AM`,
      `Peak hour: ${hourLabel(w.peakHour)}`,
      `Most active day: ${topDay}`,
    ]);
  if (w.weekendShare > 0.4)
    return P("The Weekend Builder", "cat", [
      `${pct(w.weekendShare)}% of activity on weekends`,
      `Most active day: ${topDay}`,
      `${f(t.commits)} commits this year`,
    ]);
  if (t.reviews > t.prs * 1.5 && t.reviews > 10)
    return P("The Ghost Reviewer", "reviewer", [
      `${f(t.reviews)} reviews given`,
      `${f(t.prs)} PRs opened`,
      `${ratio.toFixed(1)}x more reviews than PRs`,
    ]);
  if (w.streak.longest >= 30)
    return P("The Marathoner", "fox", [
      `${w.streak.longest}-day longest streak`,
      `${active} active days`,
      `Most active day: ${topDay}`,
    ]);
  if (spike > 0.06 && t.contributions >= 100)
    return P("The Sprinter", "hare", [
      `${w.busiest.count} contributions on ${w.busiest.date}`,
      `${pct(spike)}% of your year in one day`,
      `${active} active days in total`,
    ]);
  if (fixShare > 0.3 && w.code.sampled >= 20)
    return P("The Bug Squasher", "ladybug", [
      `${pct(fixShare)}% of sampled commits start with "fix"`,
      `${f(w.messages.fixCount)} fixes shipped`,
      `${f(t.issues)} issues opened`,
    ]);
  if (w.code.deletions > w.code.additions * 1.5 && w.code.sampled >= 20)
    return P("The Code Janitor", "raccoon", [
      `${f(w.code.deletions)} lines deleted`,
      `vs ${f(w.code.additions)} added`,
      `Net: ${f(w.code.deletions - w.code.additions)} lines lighter`,
    ]);
  if (w.repoCount >= 15)
    return P("The Multitasker", "octopus", [
      `${w.repoCount} repos touched`,
      `Top repo: ${w.repos[0]?.name.split("/")[1] ?? "n/a"}`,
      `${f(t.commits)} commits across them`,
    ]);
  if (w.languages.length >= 4 && w.languages[0].share < 45)
    return P("The Polyglot", "chameleon", [
      `${w.languages.length} languages in your top repos`,
      `Top: ${w.languages[0].name} at ${w.languages[0].share}%`,
      `Runner-up: ${w.languages[1].name} at ${w.languages[1].share}%`,
    ]);
  if (t.prs + t.reviews === 0 && t.commits >= 50)
    return P("The Lone Wolf", "wolf", [
      `${f(t.commits)} commits, all solo`,
      "No PRs or reviews this year",
      `Most active day: ${topDay}`,
    ]);
  return P("The Steady Shipper", "robot", [
    `${f(t.commits)} commits`,
    `${f(t.prs)} PRs opened`,
    `Most active day: ${topDay}`,
  ]);
}

export function getWrap(login: string, year: number) {
  return cached(
    `wrap:public:${login.toLowerCase()}:${year}`,
    6 * 60 * 60 * 1000,
    () => fetchWrap(login, year),
  );
}
