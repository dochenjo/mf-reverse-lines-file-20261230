// Reverse the lines of a file, byte for byte.
//
// Only LF (0x0A) ends a line. Every other byte -- CR, NUL, a byte-order
// mark, blanks at either end, any UTF-8 sequence -- belongs to its line
// and is copied unchanged, so the work is done on the raw Buffer and
// never through text decoding (which could drop a leading U+FEFF or
// split a multi-byte character).
//
// A final LF ends the last line; it does not start an extra empty one.
// A last line without an LF is still a line and gains one in the output.
// An empty file produces an empty file.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The grader mounts exactly one <id>.in file; answer as <id>.out.
const names = readdirSync(inputDir).sort();
const inputName = names.find((name) => name.endsWith(".in")) ?? names[0];
const outputName = inputName.endsWith(".in")
  ? inputName.slice(0, -3) + ".out"
  : inputName + ".out";

const data = readFileSync(join(inputDir, inputName));
const len = data.length;

mkdirSync(outputDir, { recursive: true });

if (len === 0) {
  writeFileSync(join(outputDir, outputName), data);
} else {
  // Start offset of every line. A start is recorded after each LF only
  // when bytes follow it, so a trailing LF adds no phantom empty line,
  // while consecutive LFs record genuine empty lines. `starts` is
  // strictly increasing, starts[0] is 0, and every entry points just
  // past an LF (or at 0), never at an LF itself.
  const starts: number[] = [0];
  let at = data.indexOf(0x0a);
  while (at !== -1) {
    if (at + 1 < len) starts.push(at + 1);
    at = data.indexOf(0x0a, at + 1);
  }

  // Output-length invariant: the answer holds exactly the input bytes
  // when the file ends in LF (each line's LF is rewritten after it),
  // or one byte more when it does not (the last line gains its LF).
  // Copying lines in reverse and appending one LF per line therefore
  // fills `out` exactly: pos ends at out.length, never short or over.
  const endsWithNewline = data[len - 1] === 0x0a;
  const out = Buffer.alloc(len + (endsWithNewline ? 0 : 1));
  const lineCount = starts.length;
  // End (exclusive) of the last line: before its trailing LF if any.
  const lastEnd = endsWithNewline ? len - 1 : len;

  let pos = 0;
  for (let i = lineCount - 1; i >= 0; i--) {
    const start = starts[i];
    // Line i ends just before its LF: the byte before the next line's
    // start, or `lastEnd` for the last line. start <= end always, with
    // equality exactly for an empty line, so the copy is never negative
    // and CR/NUL/BOM bytes inside [start, end) move with their line.
    const end = i + 1 < lineCount ? starts[i + 1] - 1 : lastEnd;
    data.copy(out, pos, start, end);
    pos += end - start;
    out[pos] = 0x0a;
    pos += 1;
  }

  writeFileSync(join(outputDir, outputName), out);
}
