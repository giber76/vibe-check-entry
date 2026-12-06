// Vibe Check — entry program.
// Writes a single original line (173 chars, within the 1-199 gate)
// to /output/entry.txt. Nothing else is written.
// Joke construction: the line names the absurd ceremony this very
// codebase went through — a witnessed recording session, a git commit,
// a sealed transcript bundle — all to produce one sentence that writes
// itself to /output/entry.txt. The ceremony IS the vibe: a one-file
// program that acts like it is launching a satellite to deliver a
// Post-it note.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My codebase gives off the vibe of a one-file program that booked a recording session, a git commit, and a sealed bundle just to write a single sentence to /output/entry.txt.";

// The gate allows 1-199 characters: refuse to write anything outside it
// rather than silently submit an invalid entry.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(
    `entry line is ${LINE.length} chars, outside the 1-199 gate`,
  );
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
