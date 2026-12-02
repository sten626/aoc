import { Counter } from '@utils/collections';

export function part1(input: string): number | string {
  const counter = new Counter(input.split('\n'));
  const product = counter
    .mostCommon(3)
    .map((x) => Number(x[0]))
    .reduce((prev, cur) => prev * cur, 1);
  return product;
}

export function part2(input: string): number | string {
  const counter = new Counter(input.split('\n'));
  const product = counter
    .leastCommon(3)
    .map((x) => Number(x[0]))
    .reduce((prev, cur) => prev * cur, 1);
  return product;
}
