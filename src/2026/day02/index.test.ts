import { describe, expect, test } from 'bun:test';

import { part1, part2 } from './index.ts';

describe('2026 Day 2', () => {
  test('part 1 example', () => {
    const example1 = `roygbv`;
    const example2 = `vbgyor`;
    const example3 = `vvvvvv`;
    expect(part1(example1)).toBe(11);
    expect(part1(example2)).toBe(30);
    expect(part1(example3)).toBe(35);
  });

  test('part 2 example', () => {
    const example1 = 'rybryb';
    const example2 = 'vrvbvg';
    const example3 = 'groovyyoyo';
    const example4 = 'roygbvroygbvroygbv';
    expect(part2(example1)).toBe(32);
    expect(part2(example2)).toBe(33);
    expect(part2(example3)).toBe(55);
    expect(part2(example4)).toBe(103);
  });
});
