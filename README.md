# makefun-whitespace-squeezer

[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/hao1tian/makefun-whitespace-squeezer/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/hao1tian/makefun-whitespace-squeezer/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Whitespace Squeezer for the make.fun "Whitespace Squeezer: fastest Node 22 normalizer" bounty.

- Entrypoint: `main.ts` at the repository root, run on Node 22 (`node main.ts`).
- Reads the single `/input/<id>.in` file, writes the byte-for-byte normalized result to `/output/<id>.out`.
- Only U+0020 (space) and U+0009 (tab) are whitespace; U+000A (LF) is the line ending. Every other byte is copied verbatim, including other Unicode spaces and multibyte UTF-8 lead/continuation bytes.
- A run of spaces/tabs between two ordinary characters collapses to one space; a run at the line start or end is dropped; an all-whitespace line is kept as an empty line; LF count and positions are preserved exactly.
- Standard library only, no network, no subprocess, deterministic.
