import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "The elves labeled every box 'definitely not socks,' so technically the universe pranked us both; keep the receipt, I kept the reindeer.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
