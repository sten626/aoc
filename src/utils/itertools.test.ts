import { describe, expect, test } from 'bun:test';

import { enumerate, range } from './itertools.ts';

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

describe('range', () => {
  test('returns values from 0 up to stop, exclusive', () => {
    expect([...range(5)]).toEqual([0, 1, 2, 3, 4]);
  });

  test('returns values from start up to stop, exclusive', () => {
    expect([...range(2, 7)]).toEqual([2, 3, 4, 5, 6]);
    expect([...range(-3, 2)]).toEqual([-3, -2, -1, 0, 1]);
  });

  test('supports positive and negative steps', () => {
    expect([...range(1, 10, 2)]).toEqual([1, 3, 5, 7, 9]);
    expect([...range(5, -2, -2)]).toEqual([5, 3, 1, -1]);
  });

  test('handles empty and descending ranges', () => {
    expect([...range(0)]).toEqual([]);
    expect([...range(5, 2)]).toEqual([]);
    expect([...range(2, 5, -1)]).toEqual([]);
  });

  test('throws when the step is zero', () => {
    expect(() => [...range(0, 5, 0)]).toThrow('range step cannot be zero');
  });

  test('yields lazily as a generator', () => {
    const it = range(2, 5);

    expect(it.next()).toEqual({ value: 2, done: false });
    expect(it.next()).toEqual({ value: 3, done: false });
    expect(it.next()).toEqual({ value: 4, done: false });
    expect(it.next()).toEqual({ value: undefined, done: true });
  });
});
