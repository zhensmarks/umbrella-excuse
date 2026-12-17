#!/usr/bin/env node
// Writes one line: the umbrella's excuse for vanishing in the rain.
// Deterministic: the same build always writes the same byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 280;

type Line = { text: string; bite: number; why: string };

// Each line is the umbrella talking. bite is how hard the twist lands:
// concrete umbrella detail first, then the turn.
const LINES: Line[] = [
  {
    text:
      "Nothing personal. I was a free umbrella from a bank, and the first time it rained you leaned on me like a mortgage — so I did what banks do with a bad loan and vanished.",
    bite: 9,
    why: "free bank umbrella, mortgage lean, bad loan exit",
  },
  {
    text:
      "You called me a two-dollar umbrella. The puddle called me shelter. I made my choice.",
    bite: 8,
    why: "two-dollar slight, puddle as rival, clean turn",
  },
  {
    text:
      "I didn't run off, I renegotiated: your scalp gets wet, I keep my ribs, and the puddle gets a witness. Everybody wins but you.",
    bite: 7,
    why: "renegotiation, ribs kept, puddle witness",
  },
  {
    text:
      "You left me in a taxi in July and only remembered me when the sky opened. I have a new family now. They fold me correctly.",
    bite: 8,
    why: "left in a taxi, new family, folded right",
  },
];

// One line, flattened, trimmed, and never over the cap: the judge reads a
// single string, so a stray newline or a double space costs the read.
function oneLine(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function pick(): string {
  const fit = LINES.map((l) => ({ ...l, text: oneLine(l.text) }))
    .filter((l) => l.text.length > 0 && l.text.length <= LIMIT);
  if (fit.length === 0) throw new Error("no line fits the cap");
  return fit.reduce((best, l) => (l.bite > best.bite ? l : best)).text;
}

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const line = pick();
writeFileSync(join(out, "entry.txt"), line, "utf8");
console.log(line);
