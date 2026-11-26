// Sums the gzipped size of every JS file the home page loads up front (script tags + modulepreloads).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const BUDGET_KB = 350;
const html = readFileSync("out/index.html", "utf8");
const srcs = new Set(
  [...html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+\.js)"/g)].map((m) => m[1]),
);
let total = 0;
for (const src of srcs) total += gzipSync(readFileSync(join("out", src))).length;
const kb = total / 1024;
console.log(`first-load JS: ${kb.toFixed(1)} KB gzipped across ${srcs.size} files (budget ${BUDGET_KB} KB)`);
if (kb > BUDGET_KB) {
  console.error("Over budget.");
  process.exit(1);
}
