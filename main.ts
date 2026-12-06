// The Worst Sentence in a Code Review — make.fun entry, v2 revision.
// program/v1: writes one line to /output/entry.txt. No network, no input,
// no randomness — the same bytes on every run.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: one sentence, spoken by the reviewer, with the punch
// landing on the last words — the only comment on a 3,000-line diff.
const LINE =
  "I reviewed all 3,000 lines and my only comment is 'nit: trailing whitespace'.";

function outputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "output");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
// Exact bytes, no trailing newline: the gate counts every character.
writeFileSync(target, LINE, "utf8");
process.stdout.write(LINE + "\n");
