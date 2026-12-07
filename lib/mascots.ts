import type { Mascot } from "./types";

// One entry per mascot. Order matters: the "other types" strip rotates through this list.
// To use real artwork, add public/mascots/<key>.png (e.g. owl.png). Emoji is the fallback.
export const MASCOTS: { key: Mascot; emoji: string; type: string }[] = [
  { key: "owl", emoji: "🦉", type: "Night Owl" },
  { key: "bird", emoji: "🐥", type: "Early Bird" },
  { key: "cat", emoji: "🐱", type: "Weekend Builder" },
  { key: "reviewer", emoji: "👻", type: "Ghost Reviewer" },
  { key: "fox", emoji: "🦊", type: "Marathoner" },
  { key: "robot", emoji: "🤖", type: "Steady Shipper" },
  { key: "octopus", emoji: "🐙", type: "Multitasker" },
  { key: "raccoon", emoji: "🦝", type: "Code Janitor" },
  { key: "ladybug", emoji: "🐞", type: "Bug Squasher" },
  { key: "wolf", emoji: "🐺", type: "Lone Wolf" },
  { key: "chameleon", emoji: "🦎", type: "Polyglot" },
  { key: "hare", emoji: "🐇", type: "Sprinter" },
  { key: "sprout", emoji: "🌱", type: "Explorer" },
];

export const EMOJI = Object.fromEntries(MASCOTS.map((m) => [m.key, m.emoji])) as Record<Mascot, string>;
export const TYPE_NAME = Object.fromEntries(MASCOTS.map((m) => [m.key, m.type])) as Record<Mascot, string>;
