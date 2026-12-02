import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
const review = "Two stars: adulthood promised freedom, but delivered bills, laundry, and exhaustion by 9 p.m. for no reason.";
const words = review.split(/\s+/).filter(Boolean);

if (words.length > 25 || review.length > 160 || /[\r\n]/.test(review)) {
  throw new Error("review exceeds the bounty limits");
}

mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outFile, review + "\n", "utf8");
chmodSync(outFile, 0o644);
