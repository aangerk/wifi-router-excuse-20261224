// Entry: the funniest one-line excuse your Wi-Fi router makes for a dropped call.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I throttled your call mid-'can you hear me?': the fridge's cat videos have 2 years' seniority, so you're on the 2.4 band till the credits.";

if (entry.includes("\n") || entry.trim() !== entry)
  throw new Error("entry must be one trimmed line");
if (entry.length === 0 || entry.length > 160)
  throw new Error(`entry length out of gate: ${entry.length}/160`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written (${entry.length}/160 chars)`);
