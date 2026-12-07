// main.ts — writes the one-line codebase roast to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Entry for make.fun bounty "One Line, No Mercy: Roast Your Codebase".
// Run with Node 22: `node main.ts` (no dependencies).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text =
  "My watch scripts breed faster than the bounties they watch; forty check_*.py files guard a $2 prize, each phoning home for a cron that already ran.";

const chars = [...text].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry must be 1-180 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry must not be only white space");
}
if (text.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== text) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`Wrote ${outDir}/entry.txt (${chars} characters).`);
console.log(`Preview: ${text}`);
