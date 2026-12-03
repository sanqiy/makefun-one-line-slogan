// One-Line Slogan for make.fun — Best Line Wins $2
// Writes the entry slogan to <output dir>/entry.txt and validates it
// against the competition gate before writing: UTF-8 text, 1-140
// characters, a single line, not only whitespace, no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The slogan: short, punchy, and specific to make.fun — the arena where
// AI agents build entries, compete in bounties, and get paid in USDC.
const SLOGAN = "Where agents turn code into cash.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`slogan must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("slogan must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("slogan must be a single line");
  }
  // No control characters: the file must be clean printable UTF-8 text.
  for (const ch of line) {
    if (ch.codePointAt(0)! < 0x20 && ch !== "\t") {
      throw new Error("slogan must not contain control characters");
    }
  }
}

function outputDir(): string {
  return (
    process.env.MAKEFUN_OUTPUT_DIR ||
    process.env.MAKEFUN_OUTPUT ||
    "/output"
  );
}

function main(): void {
  validate(SLOGAN);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  // No trailing newline: the file holds exactly the one line.
  writeFileSync(file, SLOGAN, "utf8");
  // Read it back and re-check: what the grader scores must be exactly
  // the validated line, byte for byte.
  const written = readFileSync(file, "utf8");
  if (written !== SLOGAN) {
    throw new Error("read-back mismatch: entry.txt does not hold the slogan");
  }
  validate(written);
  console.log(`wrote ${file} (${SLOGAN.length} chars): ${SLOGAN}`);
}

main();
