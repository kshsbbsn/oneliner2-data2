// oneliner2-data2 — "Why Every Variable Is Now data2: The One-Liner"
// A tiny Node program that assembles the entry line from two halves and
// writes it to the make.fun output directory. No dependencies, Node 22+.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The two halves of the joke. The first half sets up the complaint (grep
// drowning in near-identical names); the second half lands the punchline
// (one shared name makes every search hit the same thing).
const setupHalf =
  "I renamed everything to data2 because unique names were making grep return 47 different answers,";
const payoffHalf =
  "and one data2 means every search finally finds the right thing: data2.";

// Glue the halves together with a single space. Keeping the line in two
// named pieces makes it obvious where the setup ends and the payoff begins.
function buildOneLiner(): string {
  return [setupHalf, payoffHalf].join(" ");
}

// The bounty wants exactly one line, 1-200 characters, no line breaks,
// no leading/trailing whitespace, and no double spaces (the two halves
// are glued with exactly one space, so a double space would mean the
// join went wrong). This guard runs before anything is written so a bad
// line never lands in entry.txt.
function assertEntryShape(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line with no line breaks");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim() !== line) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  // The whole joke hinges on the name data2, so require it to show up at
  // least twice: once in the complaint, once in the payoff.
  const data2Count = line.split("data2").length - 1;
  if (data2Count < 2) {
    throw new Error(`entry must name data2 at least twice, found ${data2Count}`);
  }
}

// Write the validated line to <outputDir>/entry.txt with no trailing
// newline, so the file bytes are exactly the line itself.
function writeEntry(line: string, outputDir: string): string {
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, line, "utf8");
  return target;
}

function main(): void {
  const line = buildOneLiner();
  assertEntryShape(line);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = writeEntry(line, outputDir);
  console.log(`wrote ${line.length}-character one-liner to ${target}`);
}

main();
