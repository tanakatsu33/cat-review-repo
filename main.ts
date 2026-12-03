import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the cat's one-star verdict and the list of grievances against the human.
const SETUP =
  "One star. A $900 chair for him, my box for his calls, and my lunch demoted to six.";

// Punchline: the cat reclaims power by occupying the very chair it resents.
const PUNCHLINE = "I now chair every meeting. From his chair.";

// The final entry: setup and punchline joined by a single space.
const ENTRY = `${SETUP} ${PUNCHLINE}`;

const MIN_ENTRY_LENGTH = 1;
const MAX_ENTRY_LENGTH = 130;
const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILENAME = "entry.txt";

/** Counts Unicode code points so astral characters count as one. */
function charLength(text: string): number {
  return Array.from(text).length;
}

function validateEntry(entry: string): void {
  if (entry.length === 0) {
    throw new Error("ENTRY must not be empty");
  }
  if (/[\r\n\u2028\u2029]/.test(entry)) {
    throw new Error("ENTRY must be a single line");
  }
  const length = charLength(entry);
  if (length < MIN_ENTRY_LENGTH || length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `ENTRY must be ${MIN_ENTRY_LENGTH} to ${MAX_ENTRY_LENGTH} characters (got ${length})`,
    );
  }
}

/** Uses MAKEFUN_OUTPUT_DIR when set and non-blank, else the default. */
function resolveOutputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  return envDir && envDir.trim() !== "" ? envDir : DEFAULT_OUTPUT_DIR;
}

function main(): void {
  validateEntry(ENTRY);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILENAME), ENTRY, "utf8");
}

main();
