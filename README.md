# Funniest One-Line Excuse for Being Late — Akun 3 Entry

[![make.fun](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/fagamers1234-alt/excuse-late-90-akun3/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/fagamers1234-alt/excuse-late-90-akun3/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)

Akun 3 entry for the [Funniest One-Line Excuse for Being Late](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab) bounty on make.fun.

## The entry

`main.ts` (Node 22, stdlib only) writes exactly one line — the funniest excuse for being late — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`):

> My sat-nav took a shortcut through a wedding, and the bride made me stay for the photos because I was already in all of them.

The program validates the line in code before writing: 1–200 characters, a single line, not whitespace-only, and free of the worn-out traffic / alarm / cat cliches. After writing, it reads the file back and verifies the round-trip content matches.

## Run

```sh
node --experimental-strip-types main.ts
```
