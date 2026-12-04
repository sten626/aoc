import { enumerate, range } from '@utils/itertools';

export function part1(input: string): number | string {
  const rows = input.split('\n');
  let nSquares = 0;

  for (const [iRow, row] of enumerate(rows)) {
    for (const [iCol, mark] of enumerate(row)) {
      if (mark !== '#') {
        continue;
      }

      // Have first tree; find a second tree in the row.
      for (const iCol2 of range(iCol + 1, row.length)) {
        const mark2 = row[iCol2];

        if (mark2 !== '#') {
          continue;
        }

        // Have second tree in row; find the distance between and check a row that far
        // down for a match.
        // Could add an optimization to track how far down we are and skip columns that
        // are too far over but doesn't seem necessary.
        const distance = iCol2 - iCol;
        const iRow2 = iRow + distance;
        const row2 = rows[iRow2];

        if (row2 === undefined) {
          continue;
        }

        if (row2.charAt(iCol) === '#' && row2.charAt(iCol2) === '#') {
          nSquares += 1;
        }
      }
    }
  }

  return nSquares;
}

export function part2(_input: string): number | string {
  return 0;
}
