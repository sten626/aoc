import { describe, expect, test } from 'bun:test';

import { part1, part2 } from './index.ts';

const example = `
#.###
.##.#
##.##
.#.#.
.##.#
`.trim();

const example2 = `
.##..
.##.#
.....
#.##.
..##.
`.trim();

const example3 = `
#.#.#
.....
#.#.#
.....
#.#.#
`.trim();

const example4 = `
#####
#####
#####
#####
#####
`.trim();

describe('2026 Day 3', () => {
  test('part 1 example', () => {
    expect(part1(example)).toBe(1);
    expect(part1(example2)).toBe(2);
    expect(part1(example3)).toBe(5);
    expect(part1(example4)).toBe(30);
  });

  test('part 2 example', () => {
    expect(part2(example)).toBe(0);
  });
});
