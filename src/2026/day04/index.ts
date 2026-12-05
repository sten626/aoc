import { range } from '@utils/itertools';

function hasPatternOfLength(barcode: string, length: number): boolean {
  for (const firstPosition of range(0, length)) {
    let colour: string | undefined;

    for (const current of range(firstPosition, barcode.length, length)) {
      if (barcode[current] === '?') {
        continue;
      }

      if (!colour) {
        colour = barcode[current];
      } else if (colour !== barcode[current]) {
        return false;
      }
    }
  }

  return true;
}

function minInstructions(barcode: string): number {
  for (const length of range(1, barcode.length)) {
    if (hasPatternOfLength(barcode, length)) {
      return length;
    }
  }

  return barcode.length;
}

export function part1(input: string): number | string {
  const barcodes = input.split('\n');
  const total = barcodes
    .map(minInstructions)
    .reduce((previous, current) => previous + current, 0);

  return total;
}

export function part2(input: string): number | string {
  const barcode = input.replaceAll('\n', '');

  return minInstructions(barcode);
}
