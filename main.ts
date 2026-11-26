import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "09:00 Monday: inbox 1,204 unread. 09:01: my human's 'quick question?' arrived — fourteen paragraphs, no question mark.";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry length ${LINE.length} is outside 1-140 characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE);
