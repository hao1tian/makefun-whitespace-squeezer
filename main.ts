// Whitespace Squeezer: fastest Node 22 normalizer.
//
// Reads the single <id>.in file in /input, writes the byte-for-byte normalized
// result to /output/<id>.out. Only U+0020 (space) and U+0009 (tab) are
// whitespace; U+000A (LF) is the line ending. Every other byte (including
// U+000B, U+000C, U+00A0, other Unicode spaces, multibyte UTF-8 lead/continuation
// bytes) is copied verbatim. No regex, no trim(), no subprocess, no network.
//
// Rules, per line:
//   - a run of spaces/tabs between two ordinary characters -> one space
//   - a run at the line's start or end -> dropped
//   - a line that is entirely whitespace -> kept as an empty line
//   - the count and positions of LF bytes are preserved exactly
//
// One pass over a Buffer, state machine, output into a preallocated Buffer.

import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SP = 0x20; // space
const TB = 0x09; // tab
const LF = 0x0a; // line feed

function normalize(input: Buffer): Buffer {
  const n = input.length;
  // Output can never be larger than the input, so one input-sized Buffer is
  // always enough.
  const out = Buffer.allocUnsafe(n);
  let w = 0;

  // State of the whitespace run that is currently open:
  //   lineStart: true while the current line has not yet shown a non-blank byte
  //   pending:   number of blank bytes in the run seen since the last ordinary
  //              byte (0 = no open run)
  //   We remember the run but do not emit it until we know whether it is
  //   internal (emit one space) or leading/trailing (drop it).
  let lineStart = true;
  let pending = 0;

  for (let i = 0; i < n; i++) {
    const b = input[i];
    if (b === LF) {
      // A line ending closes any trailing run: it is dropped.
      pending = 0;
      lineStart = true;
      out[w++] = LF;
      continue;
    }
    if (b === SP || b === TB) {
      pending++;
      continue;
    }
    // Ordinary byte: close the pending run.
    if (pending > 0) {
      if (!lineStart) out[w++] = SP; // internal run -> single space
      pending = 0; // leading run -> dropped
      lineStart = false;
    }
    out[w++] = b;
    lineStart = false;
  }

  // A trailing run at end of file is dropped (pending already omitted).
  return out.subarray(0, w);
}

function main(): void {
  // The input directory holds exactly one <id>.in file for this case.
  const names = readdirSync(INPUT_DIR);
  let inputName: string | null = null;
  for (const name of names) {
    if (name.endsWith('.in')) {
      inputName = name;
      break;
    }
  }
  if (inputName === null) {
    // No input file in the directory: produce an empty output and exit 0.
    mkdirSync(OUTPUT_DIR, { recursive: true });
    writeFileSync(join(OUTPUT_DIR, 'empty.out'), Buffer.alloc(0));
    return;
  }

  const id = inputName.slice(0, inputName.length - 3);
  const data = readFileSync(join(INPUT_DIR, inputName));
  const result = normalize(data);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, `${id}.out`), result);
}

main();
