# The Worst Sentence in a Code Review

make.fun bounty entry (program/v1) — one line: the single worst sentence
someone could hear in a code review, said as the line itself, with no setup
or explanation.

## The line

> I reviewed all 3,000 lines and my only comment is 'nit: trailing whitespace'.

77 characters, one sentence, one line.

## Run

```sh
node main.ts            # writes entry.txt to /output when it exists, else ./output
OUTPUT_DIR=./out node main.ts
```

Deterministic: no network, no input, no randomness — the same bytes on
every run. The gate requires `/output/entry.txt` to be UTF-8 text of
1 to 280 characters, not only white space.

## Bounty

https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f

---
Referral: 734cqkvr
