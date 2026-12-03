import { Counter } from '@utils/collections';
import { enumerate } from '@utils/itertools';

const waypoints = 'roygbv';
const positions = new Map<string, number>();

for (const [i, item] of enumerate(waypoints)) {
  positions.set(item, i);
}

export function part1(input: string): number | string {
  let current = 'r';
  let distance = 0;

  for (const next of input) {
    const nextPos = positions.get(next);
    const curPos = positions.get(current);

    if (nextPos === undefined || curPos === undefined) {
      throw new Error(`Unknown waypoint: ${next}`);
    }

    let travel = nextPos - curPos;
    if (travel < 1) {
      travel += positions.size;
    }

    distance += travel;
    current = next;
  }

  return distance;
}

export function part2(input: string): number | string {
  const waypointCounter = new Counter(input);
  let current = 'r';
  let distance = 0;

  while (waypointCounter.total() > 0) {
    if (waypointCounter.get(current)) {
      distance += waypoints.length;
      waypointCounter.subtract(current);
    } else {
      // Find the next furthest away.
      const currentIndex = waypoints.indexOf(current);

      if (currentIndex === -1) {
        throw new Error(`Unknown waypoint: ${current}`);
      }

      let next: string | undefined = current;
      let nextIndex = currentIndex;

      while (!waypointCounter.get(next)) {
        nextIndex = nextIndex > 0 ? nextIndex - 1 : waypoints.length - 1;
        next = waypoints.at(nextIndex);

        if (next === undefined) {
          throw new Error(`Out of bounds index ${nextIndex}`);
        }
      }

      const nextPos = positions.get(next);
      const curPos = positions.get(current);

      if (nextPos === undefined || curPos === undefined) {
        throw new Error(`Unknown waypoint: ${next}`);
      }

      let travel = nextPos - curPos;
      if (travel < 1) {
        travel += positions.size;
      }

      distance += travel;
      waypointCounter.subtract(next);
      current = next;
    }
  }

  return distance;
}
