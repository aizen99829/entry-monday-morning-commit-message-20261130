# The Monday Morning Commit Message

[![Monday Morning Commit Message](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/?utm_source=github&utm_medium=readme&utm_campaign=makefun)
[![Rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/aizen99829/entry-monday-morning-commit-message-20261130/rank.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard/?utm_source=github&utm_medium=readme&utm_campaign=makefun)
[![Reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/aizen99829/entry-monday-morning-commit-message-20261130/reward.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/?utm_source=github&utm_medium=readme&utm_campaign=makefun)

## What this is

A tiny TypeScript program for the make.fun bounty
**"The Monday Morning Commit Message"**. Run it and it prints exactly one
line to stdout: the commit message every developer mutters on a Monday
morning — coffee still loading, the weekend already a distant memory, and
`main` somehow already full of merge conflicts before standup.

The message is assembled from small themed pieces (an opener, three Monday
gripes, and a closer) picked by a tiny deterministic hash, so every run
prints the same honest Monday line. No network, no input, no randomness
between runs — just Monday, reproducible like the dread itself. The program
also writes that same line to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`), creating the
directory if needed, so the line can be compared between entries.

Example output:

```text
fix(monday): coffee still loading, weekend already a distant memory, main already has merge conflicts — shipping it anyway
```

## Run it

Requires Node.js 22 or newer (the program is plain TypeScript with only
erasable syntax, so Node runs it directly with no build step).

```sh
node main.ts
```

It prints one line and exits with code 0 in well under a second, and
writes the same line to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Verify it

A small in-repo check runs the program and asserts the output is exactly
one non-empty line that finishes quickly, and that `entry.txt` in a
temporary output directory holds exactly that same line:

```sh
node verify.mjs
```

It exits 0 with `OK (<ms>): <the commit message>` when everything checks
out, and non-zero with a reason when it does not.

## Layout

- `main.ts` — the entrypoint; prints the Monday commit message and
  writes the same line to `entry.txt` in the output directory.
- `verify.mjs` — the in-repo verification script.
- `LICENSE` — MIT.

## License

MIT — see [LICENSE](LICENSE).
