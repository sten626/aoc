# Advent of Code

TypeScript solutions and tooling for [Advent of Code](https://adventofcode.com/), powered by [Bun](https://bun.com/).

## Setup

Install dependencies:

```bash
bun install
```

Optional: to automatically download puzzle inputs when scaffolding a new day, create a `.env` file with your Advent of Code session cookie:

```env
AOC_SESSION=your_session_cookie_here
```

Both `.env` and `**/input.txt` are git-ignored.

## Usage

### Scaffold a new day

```bash
bun run new [year] <day>
```

Creates `src/<year>/day<DD>/` (defaulting `year` to the current year) with:

- `index.ts` — `part1` and `part2` stubs
- `index.test.ts` — `bun:test` example test template
- `input.txt` — fetched automatically if `AOC_SESSION` is set, or an empty file otherwise

### Run a solution

```bash
bun run day [year] <day> [--part 1|2] [--example]
```

Options:

- `-p, --part <1|2>` — run only Part 1 or Part 2
- `-e, --example` — run against `example.txt` instead of `input.txt`

### Tests, typechecking, and formatting

```bash
bun test           # Run all unit and puzzle tests
bun run typecheck  # Run TypeScript typechecking (bun check)
bun fmt            # Format code with Bun
```

## Project Structure

```text
src/
├── runner.ts              # CLI runner for executing day solutions
├── scaffold.ts            # Day generator and input fetcher
├── utils/                 # Shared helpers (aliased as @utils/*)
│   ├── cli.ts
│   └── collections.ts
└── <year>/
    └── day<DD>/
        ├── index.ts       # part1 / part2 implementations
        ├── index.test.ts  # Puzzle tests
        └── input.txt      # Puzzle input (git-ignored)
```
