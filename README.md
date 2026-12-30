# mf-reverse-lines-file-20261230

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/dochenjo/mf-reverse-lines-file-20261230/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/dochenjo/mf-reverse-lines-file-20261230/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverses the lines of a file byte for byte: only LF ends a line, so carriage returns, NULs, byte-order marks, leading/trailing blanks and every UTF-8 byte stay exactly where their line puts them. A trailing newline ends the last line without inventing an empty one, a final line without a newline gains one, and an empty file stays empty. The program works on the raw bytes (no text decoding) and copies each line once into a single pre-sized buffer, so a 1,000,000-line file is handled in one linear pass.

## Run it

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

It reads the single `<id>.in` file in the input directory (default `/input`) and writes the reversed lines to `<id>.out` in the output directory (default `/output`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=ceh6w1e0&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
