import { mkdir } from 'node:fs/promises';
import path from 'node:path';

import { parseYearDay } from '@utils/cli';

const USAGE = 'Usage: bun new [year] <day>';

function solutionTemplate(): string {
  return `export function part1(_input: string): number | string {
  return 0;
}

export function part2(_input: string): number | string {
  return 0;
}
`;
}

function testTemplate(year: number, day: number): string {
  return `import { describe, expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

const example = \`
\`.trim();

describe("${year} Day ${day}", () => {
  test("part 1 example", () => {
    expect(part1(example)).toBe(0);
  });

  test("part 2 example", () => {
    expect(part2(example)).toBe(0);
  });
});
`;
}

async function writeIfMissing(
  filePath: string,
  content: string,
): Promise<boolean> {
  if (await Bun.file(filePath).exists()) {
    return false;
  }
  await Bun.write(filePath, content);
  return true;
}

async function fetchPuzzleInput(
  year: number,
  day: number,
  session: string,
): Promise<string | null> {
  const url = `https://adventofcode.com/${year}/day/${day}/input`;
  try {
    const response = await fetch(url, {
      headers: {
        Cookie: `session=${session}`,
        'User-Agent': 'github.com/sten626 via bun',
      },
    });
    if (!response.ok) {
      console.warn(
        `Could not fetch input (${response.status} ${response.statusText}). Creating empty input.txt.`,
      );
      return null;
    }
    return await response.text();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(
      `Failed to fetch input (${message}). Creating empty input.txt.`,
    );
    return null;
  }
}

async function main(): Promise<void> {
  const target = parseYearDay(Bun.argv.slice(2), USAGE);
  await mkdir(target.dir, { recursive: true });

  const relDir = path.relative(process.cwd(), target.dir);

  const createdIndex = await writeIfMissing(
    path.join(target.dir, 'index.ts'),
    solutionTemplate(),
  );
  const createdTest = await writeIfMissing(
    path.join(target.dir, 'index.test.ts'),
    testTemplate(target.year, target.day),
  );

  console.log(
    createdIndex ? `Created ${relDir}/index.ts` : `Exists  ${relDir}/index.ts`,
  );
  console.log(
    createdTest
      ? `Created ${relDir}/index.test.ts`
      : `Exists  ${relDir}/index.test.ts`,
  );

  const inputPath = path.join(target.dir, 'input.txt');
  const inputFile = Bun.file(inputPath);
  const hasInput =
    (await inputFile.exists()) && (await inputFile.text()).trim().length > 0;

  if (hasInput) {
    console.log(`Exists  ${relDir}/input.txt`);
    return;
  }

  const session = Bun.env['AOC_SESSION']?.trim();
  const downloaded = session
    ? await fetchPuzzleInput(target.year, target.day, session)
    : null;

  await Bun.write(inputPath, downloaded ?? '');
  if (downloaded !== null) {
    console.log(`Fetched ${relDir}/input.txt`);
  } else if (!session) {
    console.log(
      `Created ${relDir}/input.txt (paste your puzzle input here, or set AOC_SESSION in .env)`,
    );
  } else {
    console.log(`Created ${relDir}/input.txt (empty)`);
  }
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(message);
  process.exit(1);
});
