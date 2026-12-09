import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Out-of-Office One-Liner Showdown (v2): one short out-of-office auto-reply.
// Revised line: the fern does not just watch the inbox, it has taken it over —
// an active, funny stand-in with a self-deprecating twist on the sender.
const LINE =
  "Away until Monday \u2014 the fern has taken over my inbox, and frankly its replies are better than mine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
