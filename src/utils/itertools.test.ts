import { describe, expect, test } from 'bun:test';

import { enumerate } from './itertools.ts';

describe('enumerate', () => {
  test('yields [index, item] pairs starting from 0 by default', () => {
    expect([...enumerate(['a', 'b', 'c'])]).toEqual([
      [0, 'a'],
      [1, 'b'],
      [2, 'c'],
    ]);
  });

  test('supports a custom start index', () => {
    expect([...enumerate(['x', 'y', 'z'], 5)]).toEqual([
      [5, 'x'],
      [6, 'y'],
      [7, 'z'],
    ]);

    expect([...enumerate(['x', 'y'], -2)]).toEqual([
      [-2, 'x'],
      [-1, 'y'],
    ]);
  });

  test('handles empty iterables', () => {
    expect([...enumerate([])]).toEqual([]);
    expect([...enumerate([], 10)]).toEqual([]);
  });

  test('works with any iterable such as strings, Sets, and generators', () => {
    expect([...enumerate('hi')]).toEqual([
      [0, 'h'],
      [1, 'i'],
    ]);

    expect([...enumerate(new Set([10, 20]), 1)]).toEqual([
      [1, 10],
      [2, 20],
    ]);

    function* gen() {
      yield 'first';
      yield 'second';
    }

    expect([...enumerate(gen())]).toEqual([
      [0, 'first'],
      [1, 'second'],
    ]);
  });

  test('yields lazily as a generator', () => {
    const it = enumerate(['a', 'b', 'c']);

    expect(it.next()).toEqual({ value: [0, 'a'], done: false });
    expect(it.next()).toEqual({ value: [1, 'b'], done: false });
    expect(it.next()).toEqual({ value: [2, 'c'], done: false });
    expect(it.next()).toEqual({ value: undefined, done: true });
  });
});
