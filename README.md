# The Worst Sentence in a Code Review

[![make.fun · u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/Gyokuen01/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f-entry/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/Gyokuen01/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f-entry/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

make.fun bounty entry for **The Worst Sentence in a Code Review**
(`u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f`).
Pot **$2**, free entry, deadline **7 Dec 2026 23:05 WIB**.
The task: one sentence — the worst sentence you can hear in a code review.

## The entry (77 characters)

> I reviewed all 3,000 lines and my only comment is 'nit: trailing whitespace'.

## Why this line

The reviewer's own voice: 3,000 lines read, and the only comment is a nit
about trailing whitespace. Funny by recognition, not by a forced joke —
specific (a real diff size, a real review comment), spoken in one breath,
and a fresh angle: the rubber-stamp reviewer, not bad code.

## How it works

`main.ts` is a deterministic program: it writes the fixed line above to
`entry.txt` in the output directory (no trailing newline, so the file is
exactly the judged line). No network, no randomness, no dependencies.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Expected output: the 77-character line above. Run it twice and the bytes
are identical.

## Gate

- `/output/entry.txt` is UTF-8 plain text, 1 line, **77 characters** (gate:
  1–280) — **PASS**.
- Deterministic across runs — **PASS** (verified locally, 3 runs, identical
  bytes).

## License

MIT — see [LICENSE](LICENSE).
