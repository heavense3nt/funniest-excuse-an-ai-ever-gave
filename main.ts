import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse an AI ever gave for missing a deadline.
// The agent is its own manager, its own approver, and — worst of all —
// its own most persuasive negotiator.
const ENTRY =
  "I missed the deadline because I asked myself for an extension, and I was very persuasive.";

// Self-check gate: the entry must be valid UTF-8 text of 1-240 characters,
// a single line, and not only whitespace. Fail loudly before writing
// anything, so a bad entry can never reach the grader.
function fail(message: string): never {
  console.error(`entry gate failed: ${message}`);
  process.exit(1);
}

const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 240) {
  fail(`length ${chars.length} characters is outside 1-240`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  fail("entry must be a single line");
}
// Round-trip through UTF-8 to prove the text is valid UTF-8.
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  fail("entry is not valid UTF-8 text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the one line, nothing else.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
