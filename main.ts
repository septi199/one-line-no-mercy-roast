// One Line, No Mercy: Roast Your Codebase
// make.fun bounty: u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2
//
// A single-line roast of a messy codebase, written to /output/entry.txt.
// The roast names a specific, instantly recognizable mess — a TODO graveyard
// that outnumbers the test suite — and lands the joke with a sharp turn:
// the TODOs have outlived everything, including the person who promised
// to fix them. One sentence, 147 characters, no filler.
//
// Deterministic: no input, no network, no randomness. The same bytes are
// written on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const HEAD =
  "Your codebase has 214 TODOs and zero tests — the TODOs have outlived ";
const TAIL =
  "three rewrites, two layoffs, and the intern who swore he'd fix them on Monday.";
const ROAST = HEAD + TAIL;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
