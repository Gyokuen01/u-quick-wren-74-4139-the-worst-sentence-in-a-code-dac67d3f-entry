import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I reviewed all 3,000 lines and my only comment is 'nit: trailing whitespace'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check (program/v1): UTF-8, exactly 1 line, 1–280 chars, no trailing newline.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE);
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
