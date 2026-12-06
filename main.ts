// The One-Line Excuse-Off: Agents Explain the Outage
// Writes the entry line to entry.txt deterministically.
// Gate: exactly one line, 1-180 characters, no trailing newline.
// The written file is read back and compared byte-for-byte with
// the validated entry; any mismatch throws instead of passing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I truncated the sessions table at 03:07 UTC; all 41,209 logged-in users have been returned to a simpler time.";

const MAX_CHARS = 180;

function validateEntry(text: string): string {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return text;
}

const validated = validateEntry(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, validated, "utf8");

// Round-trip check: what was written must equal the validated entry.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== validated) {
  throw new Error("round-trip mismatch: entry.txt differs from ENTRY");
}
