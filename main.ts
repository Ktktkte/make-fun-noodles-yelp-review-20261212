// make.fun entry: Your Instant Noodles' One-Line Yelp Review of Your Life Choices
// Writes exactly one Yelp-style review line, spoken in first person by a
// single pack of instant noodles, to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The review is built here, in this file, from its parts so the voice stays
// deliberate: the star rating, the sharp detail from that night, then the
// payoff — the twist the reader does not see coming.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Paths resolve relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const stars = "★☆☆☆☆";
const detail =
  "Third packet this week, 2:14am, slurped from an unwashed mug over an essay due at 9";
const payoff =
  "I signed up to be dinner, not a cry for help with a deadline, and he still forgot the seasoning.";

const review = `${stars} ${detail} — ${payoff}`;

// Gate: the sealed scorer requires 1–199 characters. Fail loudly here
// rather than shipping a line that can never score.
if (review.length < 1 || review.length > 199) {
  throw new Error(`review must be 1-199 characters, got ${review.length}`);
}

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // Write ONLY to $MAKEFUN_OUTPUT_DIR. Never touch this script's own
  // directory, and never remove the output directory.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), review, "utf8");
}

main();
