import path from 'node:path';
import { parseArgs } from 'node:util';

import { parseYearDay } from '@utils/cli';

type SolverFn = (input: string) => unknown | Promise<unknown>;

interface DayModule {
  part1?: SolverFn;
  part2?: SolverFn;
}

const USAGE = 'Usage: bun day [year] <day> [--part 1|2] [--example]';

function formatDuration(nanoseconds: number): string {
  if (nanoseconds < 1_000_000) {
    return `${(nanoseconds / 1_000).toFixed(2)} µs`;
  }
  if (nanoseconds < 1_000_000_000) {
    return `${(nanoseconds / 1_000_000).toFixed(2)} ms`;
  }
  return `${(nanoseconds / 1_000_000_000).toFixed(3)} s`;
}

async function runPart(
  label: string,
  fn: SolverFn | undefined,
  input: string,
): Promise<void> {
  if (!fn) {
    console.log(`${label}: (not implemented)`);
    return;
  }

  const start = Bun.nanoseconds();
  const result = await fn(input);
  const elapsed = Bun.nanoseconds() - start;

  console.log(`${label}: ${String(result)} (${formatDuration(elapsed)})`);
}

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      part: { type: 'string', short: 'p' },
      example: { type: 'boolean', short: 'e', default: false },
    },
    allowPositionals: true,
  });

  const target = parseYearDay(positionals, USAGE);
  const partFilter = values.part ? Number(values.part) : undefined;
  if (partFilter !== undefined && partFilter !== 1 && partFilter !== 2) {
    throw new Error(`Invalid --part "${values.part}". Expected 1 or 2.`);
  }

  const modulePath = path.join(target.dir, 'index.ts');
  if (!(await Bun.file(modulePath).exists())) {
    console.error(
      `No solution found at ${path.relative(process.cwd(), modulePath)}`,
    );
    console.error(`Run: bun new ${target.year} ${target.day}`);
    process.exit(1);
  }

  const inputName = values.example ? 'example.txt' : 'input.txt';
  const inputPath = path.join(target.dir, inputName);
  const inputFile = Bun.file(inputPath);

  if (!(await inputFile.exists())) {
    console.error(
      `Missing input file: ${path.relative(process.cwd(), inputPath)}`,
    );
    process.exit(1);
  }

  const input = (await inputFile.text()).trim();
  if (input.length === 0) {
    console.error(
      `Input file is empty: ${path.relative(process.cwd(), inputPath)}`,
    );
    process.exit(1);
  }

  const mod = (await import(modulePath)) as DayModule;
  console.log(
    `Advent of Code ${target.year} - Day ${target.dayPadded} (${inputName})`,
  );

  if (partFilter === undefined || partFilter === 1) {
    await runPart('Part 1', mod.part1, input);
  }
  if (partFilter === undefined || partFilter === 2) {
    await runPart('Part 2', mod.part2, input);
  }
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(message);
  process.exit(1);
});
