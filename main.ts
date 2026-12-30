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

mkdirSync(outputDir, { recursive: true });

if (data.length === 0) {
  writeFileSync(join(outputDir, outputName), data);
} else {
  // Start offset of every line. A start is recorded after each LF only
  // when bytes follow it, so a trailing LF adds no phantom empty line,
  // while consecutive LFs record genuine empty lines.
  const starts: number[] = [0];
  let at = data.indexOf(0x0a);
  while (at !== -1) {
    if (at + 1 < data.length) starts.push(at + 1);
    at = data.indexOf(0x0a, at + 1);
  }

  const endsWithNewline = data[data.length - 1] === 0x0a;
  const out = Buffer.alloc(data.length + (endsWithNewline ? 0 : 1));

  let pos = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    // Line i ends just before its LF: the byte before the next line's
    // start, or the end of file (minus a trailing LF) for the last line.
    const end =
      i + 1 < starts.length
        ? starts[i + 1] - 1
        : endsWithNewline
          ? data.length - 1
          : data.length;
    data.copy(out, pos, start, end);
    pos += end - start;
    out[pos] = 0x0a;
    pos += 1;
  }

  writeFileSync(join(outputDir, outputName), out);
}
