import path from 'node:path';

export interface DayTarget {
  year: number;
  day: number;
  dayPadded: string;
  dir: string;
}

/**
 * Parses `[year] <day>` positional arguments and resolves the day directory under `src/`.
 */
export function parseYearDay(args: string[], usage: string): DayTarget {
  const currentYear = new Date().getFullYear();

  let year: number;
  let day: number;

  if (args.length === 1) {
    year = currentYear;
    day = Number(args[0]);
  } else if (args.length === 2) {
    year = Number(args[0]);
    day = Number(args[1]);
  } else {
    throw new Error(usage);
  }

  if (!Number.isInteger(year) || year > currentYear + 1) {
    throw new Error(`Invalid year "${args[0] ?? ''}".\n${usage}`);
  }

  if (!Number.isInteger(day) || day < 1 || day > 25) {
    const rawDay = args.length === 1 ? args[0] : args[1];
    throw new Error(
      `Invalid day "${rawDay ?? ''}". Expected an integer between 1 and 25.\n${usage}`,
    );
  }

  const dayPadded = String(day).padStart(2, '0');
  const srcRoot = path.resolve(import.meta.dir, '..');
  const dir = path.join(srcRoot, String(year), `day${dayPadded}`);

  return { year, day, dayPadded, dir };
}
