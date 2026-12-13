// married-a-goldfish-line
//
// One bathroom-mirror note. The field was flooded with toothpaste on
// chins, coffee in blue mugs, favourite views and last hot water, so
// this note goes elsewhere: a wedding ring left in the soap dish, a
// partner who keeps thinking it is lost, and a closing beat that is a
// new event in the marriage rather than a summary — the writer would
// marry the goldfish again. Warm, specific, readable at a glance.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  opening: string;
  turn: string;
  closing: string;
}

const BEATS: Beats = {
  opening: "Love, your wedding ring is in the soap dish where you left it, not lost.",
  turn: "Again.",
  closing: "I married a goldfish and I'd do it again.",
};

function buildLine(beats: Beats): string {
  const parts: string[] = [beats.opening, beats.turn, beats.closing];
  return parts.join(" ");
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry length ${line.length} outside 1-140 chars`);
  }
  if (line !== line.trim()) {
    throw new Error("leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry contains a newline");
  }
}

const line = buildLine(BEATS);
validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
