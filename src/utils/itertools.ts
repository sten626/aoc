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

/**
 * Yields a sequence of numbers from `0` up to, but not including, `stop`.
 *
 * @param stop - Exclusive upper bound for the sequence.
 * @returns A generator yielding numbers from `0` through `stop - 1`.
 */
export function range(stop: number): Generator<number>;

/**
 * Yields a sequence of numbers from `start` up to, but not including, `stop`,
 * using `step` as the increment.
 *
 * @param start - Inclusive starting value.
 * @param stop - Exclusive ending value.
 * @param step - Difference between consecutive values (defaults to `1`).
 * @returns A generator yielding values in the requested interval.
 * @throws RangeError - Thrown if `step` is `0`.
 */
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

  if (step === 0) {
    throw new RangeError('range step cannot be zero');
  }

  if (step > 0) {
    for (let i = start; i < stop; i += step) {
      yield i;
    }
  } else {
    for (let i = start; i > stop; i += step) {
      yield i;
    }
  }
}
