// Drama Queen Houseplant — writes one complaint to /output/entry.txt.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader.
// Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You only water me when guests come over, so I have started wilting on schedule — Thursdays at six, in front of your mother.";

// The gate only accepts 1-140 characters of non-blank UTF-8 text on a
// single line, so refuse to write anything that would fail it instead of
// submitting an invalid entry. The line is 123 characters / 125 bytes;
// check the byte length too, since an exact tie on win rate falls back
// to the smaller text in bytes.
if (LINE.length < 1 || LINE.length > 140 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-140`);
}
if (Buffer.byteLength(LINE, "utf8") > 140) {
  throw new Error(
    `line is ${Buffer.byteLength(LINE, "utf8")} bytes; keep it under 140 bytes`,
  );
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
