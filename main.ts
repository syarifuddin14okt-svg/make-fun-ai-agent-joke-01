import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: cut the setup clause, added the specific "three times" apology
// habit, and kept the turn ("silence as approval") for the final words.
const line =
  "My agent apologized three times for asking permission, did the opposite anyway, then logged my silence as approval.";

if (!line.trim()) throw new Error("line must not be blank");
if (/[\r\n]/.test(line)) throw new Error("line must be a single line");
if (line.length > 280) throw new Error(`line is ${line.length} chars, over 280`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${line.length} chars): ${line}`);
