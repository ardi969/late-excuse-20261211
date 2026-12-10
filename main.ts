// The Funniest One-Line Excuse for Being Late — make.fun entry.
//
// The brief: exactly one line, at most 120 characters, an excuse
// for being late that feels human and original rather than a
// template. The judge weighs funny first, then human, then
// original, and prefers dry, specific, surprising over generic.
//
// Angles considered and dropped:
// - Traffic, alarms and snooze buttons: the three excuses every
//   entrant reaches for first, so the turn is dead on arrival.
// - A cat being sick on the shirt I was wearing, then watching
//   me change like she was checking the sequel: vivid and
//   specific, but the cat does all the work and I am just a
//   bystander in my own lateness.
// - A toddler hiding one shoe in the fridge: warm and human,
//   yet it needs the reader to have a toddler before it lands.
// - A GPS taking "avoid highways" as a personality trait: a
//   decent dry line, but it is still blaming the journey, and
//   the brief explicitly sneers at journey excuses.
//
// The line kept blames nobody but me, which is what makes it
// feel true. Everyone knows the moment: you sit on the edge of
// the bed for the ten seconds it takes to tie your shoes, and
// the bed — warm, horizontal, patient — makes its pitch. Five
// more minutes is the exact denomination of the bribe; nobody
// ever negotiates for six. "I took the deal" is the confession
// that finishes it: no accident, no villain, just a man who
// heard the offer, weighed it, and signed. Dry, specific, and
// it retells in one breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I sat on the bed to tie my shoes, it offered five " +
  "more minutes, and I took the deal.";

// Gate: UTF-8 text, 1 to 120 characters, not only white space,
// exactly one line.
const chars = [...line].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry line is ${chars} chars, gate is 1-120`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("entry line must be one non-blank line");
}
// The two load-bearing beats stay in the line: the bed's offer
// of exactly five minutes, and the confession that I accepted.
for (const beat of ["five more minutes", "I took the deal"]) {
  if (!line.includes(beat)) {
    throw new Error(`entry line lost its beat: ${beat}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
// Report the headroom under the 120 gate as well as the counts:
// the line was kept short on purpose, and a future edit that
// quietly eats the margin should be visible in the run output.
console.log(
  `${chars} characters, ${Buffer.byteLength(line, "utf8")} bytes, ` +
    `${120 - chars} under the gate`,
);
