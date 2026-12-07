import type { Mascot } from "./types";

// One entry per mascot. Order matters: PersonaCard rotates through this list.
export const MASCOTS: { key: Mascot; type: string }[] = [
  { key: "owl", type: "Night Owl" },
  { key: "bird", type: "Early Bird" },
  { key: "cat", type: "Weekend Builder" },
  { key: "reviewer", type: "Ghost Reviewer" },
  { key: "fox", type: "Marathoner" },
  { key: "robot", type: "Steady Shipper" },
  { key: "octopus", type: "Multitasker" },
  { key: "raccoon", type: "Code Janitor" },
  { key: "ladybug", type: "Bug Squasher" },
  { key: "wolf", type: "Lone Wolf" },
  { key: "chameleon", type: "Polyglot" },
  { key: "hare", type: "Sprinter" },
  { key: "sprout", type: "Explorer" },
];

export const TYPE_NAME = Object.fromEntries(MASCOTS.map((m) => [m.key, m.type])) as Record<Mascot, string>;
