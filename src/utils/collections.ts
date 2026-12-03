/**
 * A frequency-counting `Map` that tracks numeric counts for keys of type `K`.
 *
 * @remarks
 * Intentionally kept simple and minimal, with additional functionality added as
 * needed for puzzles.
 *
 * @typeParam K - Type of items being counted (defaults to `string`).
 */
export class Counter<K = string> extends Map<K, number> {
  /**
   * Creates a new `Counter`, optionally populated from an initial iterable.
   *
   * @param iterable - Optional items whose occurrences will be counted.
   */
  constructor(iterable?: Iterable<K>) {
    super();

    if (iterable !== undefined) {
      this.update(iterable);
    }
  }

  /**
   * Returns the count for `key`, or `0` if it is not present.
   *
   * @param key - The key to look up.
   * @returns The current count for `key`, defaulting to `0`.
   */
  override get(key: K): number {
    return super.get(key) ?? 0;
  }

  /**
   * Increments the count for `key` by `1`.
   *
   * @param key - The key whose count should be incremented.
   * @returns The updated count for `key`.
   */
  increment(key: K): number {
    const next = this.get(key) + 1;
    this.set(key, next);
    return next;
  }

  /**
   * Returns `[key, count]` pairs ordered from lowest count to highest.
   *
   * @param n - Optional maximum number of entries to return; omit for all entries.
   * @returns Sorted `[key, count]` tuples in ascending order of count.
   */
  leastCommon(n?: number): [K, number][] {
    return this.sortedEntries(n, (a, b) => a[1] - b[1]);
  }

  /**
   * Returns `[key, count]` pairs ordered from highest count to lowest.
   *
   * @param n - Optional maximum number of entries to return; omit for all entries.
   * @returns Sorted `[key, count]` tuples in descending order of count.
   */
  mostCommon(n?: number): [K, number][] {
    return this.sortedEntries(n, (a, b) => b[1] - a[1]);
  }

  /**
   * Decrements the count for `key` by `1`, clamping at `0`.
   *
   * @remarks
   * If `key` is already at `0` or not present, it returns `0` without inserting
   * a missing key.
   *
   * @param key - The key whose count should be decremented.
   * @returns The updated count for `key`, or `0` if already at `0`.
   */
  subtract(key: K): number {
    const next = this.get(key) - 1;

    if (next < 0) {
      return 0;
    }

    this.set(key, next);
    return next;
  }

  /**
   * Computes the sum of all counts in this `Counter`.
   *
   * @returns The total sum of all counts, or `0` if empty.
   */
  total(): number {
    return this.entries()
      .map(([_, count]) => count)
      .reduce((prev, cur) => prev + cur, 0);
  }

  /**
   * Increments counts for every item in `iterable`.
   *
   * @param iterable - Items to count and add to this instance.
   * @returns This `Counter` instance for chaining.
   */
  update(iterable: Iterable<K>): this {
    for (const item of iterable) {
      this.increment(item);
    }

    return this;
  }

  /**
   * Returns entries sorted by `compare`, optionally truncated to `n` items.
   *
   * @param n - Maximum number of entries to return (clamped at `0`), or `undefined` for all entries.
   * @param compare - Comparator function used to order `[key, count]` tuples.
   * @returns Sorted `[key, count]` tuples, optionally limited to the first `n` items.
   */
  private sortedEntries(
    n: number | undefined,
    compare: (a: [K, number], b: [K, number]) => number,
  ): [K, number][] {
    const sorted = [...this.entries()].sort(compare);

    if (n === undefined) {
      return sorted;
    }

    return sorted.slice(0, Math.max(0, n));
  }
}
