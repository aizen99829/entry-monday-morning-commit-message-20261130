/**
 * The Monday Morning Commit Message.
 *
 * A tiny program that prints exactly one commit message: the one every
 * developer mutters on a Monday morning, before the coffee has kicked in
 * and after the weekend has already slipped away. It also writes that
 * same line to entry.txt in the output directory, so the judges have a
 * file to compare between entries.
 *
 * No network, no input, no dice rolls — the same honest Monday line,
 * every single run, on exactly one line.
 */

// The fixed shape of a Monday commit: it admits defeat up front.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENER: string = "fix(monday):";

// Everything Monday throws at you before standup, in one breath.
const GRIPES: string[] = [
  "coffee still loading",
  "weekend already a distant memory",
  "main already has merge conflicts",
  "standup in ten minutes and I have no idea what I did on Friday",
  "motivation still installing updates",
  "fake enthusiasm running at 100%",
];

// How every Monday commit really ends.
const CLOSERS: string[] = [
  "shipping it anyway",
  "will fix it properly after lunch",
  "no regrets yet",
];

/**
 * A tiny deterministic hash (djb2). The seed never changes, so the same
 * Monday always picks the same gripes — reproducible, like the dread.
 */
function hashSeed(seed: string): number {
  let hash = 5381;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) + hash + seed.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/** Pick `count` consecutive items from `list`, starting at a seeded offset. */
function pickConsecutive(list: string[], seed: string, count: number): string[] {
  const start = hashSeed(seed) % list.length;
  const picked: string[] = [];
  for (let i = 0; i < count; i++) {
    picked.push(list[(start + i) % list.length]);
  }
  return picked;
}

/** Build the one Monday commit line from its themed pieces. */
function buildCommitMessage(): string {
  const gripes = pickConsecutive(GRIPES, "monday-morning", 3);
  const closer = pickConsecutive(CLOSERS, "monday-morning", 1)[0];
  return `${OPENER} ${gripes.join(", ")} — ${closer}`;
}

/** Where the entry file goes: the harness output dir, or /output. */
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv !== "" ? fromEnv : "/output";
}

/**
 * Write the exact same commit line to entry.txt inside the output
 * directory, creating the directory first if it does not exist yet.
 * This is the file the judges compare between entries.
 */
function writeEntryFile(message: string): void {
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${message}\n`, "utf8");
}

/** Print the message, save it to entry.txt, and exit cleanly. */
function main(): void {
  const message = buildCommitMessage().trim();
  const fallback =
    "fix(monday): coffee still loading, weekend already a distant memory, main already has merge conflicts — shipping it anyway";
  const line = message.length > 0 ? message : fallback;
  writeEntryFile(line);
  console.log(line);
}

main();
