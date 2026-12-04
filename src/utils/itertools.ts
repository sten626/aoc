/**
 * Yields `[index, item]` pairs for each element in `iterable`, starting from `start`.
 *
 * @typeParam T - Type of elements yielded by `iterable`.
 * @param iterable - The iterable sequence to enumerate.
 * @param start - Initial index value (defaults to `0`).
 * @returns A generator yielding `[index, item]` tuples.
 */
export function* enumerate<T>(
  iterable: Iterable<T>,
  start = 0,
): Generator<[number, T]> {
  let n = start;

  for (const item of iterable) {
    yield [n, item];
    n++;
  }
}

export function range(start: number): Generator<number>;
export function range(
  start: number,
  stop: number,
  step?: number,
): Generator<number>;
export function* range(
  startOrStop: number,
  stop?: number,
  step?: number,
): Generator<number> {
  let start = 0;

  if (stop === undefined) {
    stop = startOrStop;
  } else {
    start = startOrStop;
  }

  if (step === undefined) {
    step = 1;
  }

  for (let i = start; i < stop; i += step) {
    yield i;
  }
}
