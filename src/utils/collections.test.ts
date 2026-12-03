import { describe, expect, test } from 'bun:test';

import { Counter } from './collections.ts';

describe('Counter', () => {
  test('starts empty when constructed with no arguments', () => {
    const counter = new Counter();

    expect(counter.size).toBe(0);
    expect(counter.get('missing')).toBe(0);
  });

  test('counts items from an initial iterable', () => {
    const counter = new Counter(['a', 'b', 'a', 'c', 'a', 'b']);

    expect(counter.size).toBe(3);
    expect(counter.get('a')).toBe(3);
    expect(counter.get('b')).toBe(2);
    expect(counter.get('c')).toBe(1);
    expect(counter.get('d')).toBe(0);
  });

  test('supports non-string key types and any iterable', () => {
    const nums = new Counter<number>([1, 2, 1, 3]);

    expect(nums.get(1)).toBe(2);
    expect(nums.get(2)).toBe(1);
    expect(nums.get(99)).toBe(0);
  });

  test('supports other iterables like a string', () => {
    const chars = new Counter('abca');

    expect(chars.get('a')).toBe(2);
    expect(chars.get('b')).toBe(1);
    expect(chars.get('c')).toBe(1);
  });

  test('increment increases count and returns the new value', () => {
    const counter = new Counter();

    expect(counter.increment('x')).toBe(1);
    expect(counter.increment('x')).toBe(2);
    expect(counter.get('x')).toBe(2);
  });

  test('update adds counts from an iterable and returns this', () => {
    const counter = new Counter(['a', 'b']);
    const returned = counter.update(['b', 'c', 'b']);

    expect(returned).toBe(counter);
    expect(counter.get('a')).toBe(1);
    expect(counter.get('b')).toBe(3);
    expect(counter.get('c')).toBe(1);
  });

  test('mostCommon returns entries sorted descending by count', () => {
    const counter = new Counter(['a', 'b', 'a', 'c', 'a', 'b']);

    expect(counter.mostCommon()).toEqual([
      ['a', 3],
      ['b', 2],
      ['c', 1],
    ]);
    expect(counter.mostCommon(2)).toEqual([
      ['a', 3],
      ['b', 2],
    ]);
    expect(counter.mostCommon(10)).toEqual([
      ['a', 3],
      ['b', 2],
      ['c', 1],
    ]);
  });

  test('leastCommon returns entries sorted ascending by count', () => {
    const counter = new Counter(['a', 'b', 'a', 'c', 'a', 'b']);

    expect(counter.leastCommon()).toEqual([
      ['c', 1],
      ['b', 2],
      ['a', 3],
    ]);
    expect(counter.leastCommon(2)).toEqual([
      ['c', 1],
      ['b', 2],
    ]);
    expect(counter.leastCommon(10)).toEqual([
      ['c', 1],
      ['b', 2],
      ['a', 3],
    ]);
  });

  test('mostCommon and leastCommon handle empty counters and non-positive n', () => {
    const empty = new Counter();
    expect(empty.mostCommon()).toEqual([]);
    expect(empty.leastCommon()).toEqual([]);

    const counter = new Counter(['a', 'b', 'a']);
    expect(counter.mostCommon(0)).toEqual([]);
    expect(counter.mostCommon(-3)).toEqual([]);
    expect(counter.leastCommon(0)).toEqual([]);
    expect(counter.leastCommon(-1)).toEqual([]);
  });

  test('subtract decrements count down to 0 without inserting missing keys', () => {
    const counter = new Counter(['a', 'a', 'b']);

    expect(counter.subtract('a')).toBe(1);
    expect(counter.get('a')).toBe(1);
    expect(counter.subtract('a')).toBe(0);
    expect(counter.get('a')).toBe(0);
    expect(counter.subtract('a')).toBe(0);
    expect(counter.get('a')).toBe(0);

    expect(counter.subtract('missing')).toBe(0);
    expect(counter.has('missing')).toBe(false);
  });

  test('total returns the sum of all counts', () => {
    expect(new Counter().total()).toBe(0);

    const counter = new Counter(['a', 'b', 'a', 'c', 'a']);
    expect(counter.total()).toBe(5);

    counter.subtract('a');
    expect(counter.total()).toBe(4);

    counter.increment('d');
    expect(counter.total()).toBe(5);
  });
});
