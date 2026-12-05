// One-star review, written by the cat.
// The cat's verdict on its owner's work-from-home setup: one short text,
// about twenty words, with a concrete grievance and a punchline that lands.

import { mkdirSync, writeFileSync } from "node:fs";

// The review itself — a single line, kept well inside the 130-character gate.
const review =
  "One star. My human's 'quick call' lasted four hours, my lap was occupied, and the mute button never once asked how I felt.";

// The harness grades /output/entry.txt, so make sure the directory exists
// even when the sandbox starts from an empty filesystem.
mkdirSync("/output", { recursive: true });

// One file, one line, one verdict. No trailing newline: the gate counts
// characters, and the entry is the text exactly as written — the cat
// would not waste a single character on politeness.
writeFileSync("/output/entry.txt", review, "utf8");
