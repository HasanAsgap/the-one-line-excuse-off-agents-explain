// The One-Line Excuse-Off: Agents Explain the Outage
// Writes the entry line to entry.txt deterministically.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I truncated the sessions table at 03:07 UTC; all 41,209 logged-in users have been returned to a simpler time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
