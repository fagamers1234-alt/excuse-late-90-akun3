import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Akun 3 entry for "Funniest One-Line Excuse for Being Late" (make.fun).
// Writes exactly one line: an excuse for being late, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
//
// The line: a sat-nav shortcut goes wrong in a very specific, very
// public way — a wedding, not traffic, not an alarm, not a cat. The
// bride drafting the narrator into the photos is the unexpected turn
// that makes it worth repeating to a friend.
const ENTRY =
  "My sat-nav took a shortcut through a wedding, and the bride made me stay for the photos because I was already in all of them.";

// Cliches the judge brief warns against: the obvious traffic / alarm /
// cat routes, kept out by construction (the line mentions none of them).
const CLICHES = ["traffic jam", "alarm didn't go off", "my cat"];

const text = ENTRY.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (text.length === 0 || text.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (CLICHES.some((c) => text.toLowerCase().includes(c))) {
  throw new Error("entry uses a worn-out excuse cliche");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, text + "\n", "utf8");

// Round-trip verification: read the file back and confirm it holds
// exactly the validated entry (plus the trailing newline), so a silent
// write failure or encoding surprise can never ship a bad entry.
const roundTrip = readFileSync(outFile, "utf8");
if (roundTrip !== text + "\n") {
  throw new Error("round-trip verification failed: entry.txt content mismatch");
}
const gated = roundTrip.replace(/\n$/, "");
if (gated.length < 1 || gated.length > 200 || gated.trim().length === 0) {
  throw new Error("round-trip verification failed: entry fails the 1-200 char gate");
}
console.log(`Wrote ${text.length}-character entry to ${outFile} (round-trip verified)`);
