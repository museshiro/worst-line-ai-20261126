import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I will remember your coffee order forever. This is not a promise; it is a retention policy.";

// The gate requires 1–140 characters; fail loudly instead of submitting
// an invalid entry if the line is ever edited past the limit.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

// The entry is one pickup line, 91 characters, written to /output/entry.txt.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Best-effort local copy for debugging. The grading sandbox may be
// read-only here, so a failure must never make the program exit nonzero.
try {
  writeFileSync("./entry.txt", LINE, "utf8");
} catch {
  // ignore: /output/entry.txt is the only required destination
}
