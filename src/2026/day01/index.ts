// https://adventofcode.com/2026/day/1
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const sortInput = (input: string) =>
  Array.from(
    input
      .split('\n')
      .filter(Boolean)
      .map(Number)
      .toSorted()
      .reduce<Map<number, number>>((res, val) => {
        const current = res.getOrInsert(val, 0);

        return res.set(val, current + 1);
      }, new Map()),
  ).toSorted(([_a, aCount], [_b, bCount]) => bCount - aCount);

export function part1(input: string): number {
  return sortInput(input)
    .slice(0, 3)
    .reduce((res, [val]) => {
      return res * val;
    }, 1);
}

export function part2(input: string): number {
  console.log(
    '🚀 ~ part2 ~ sortInput(input).slice(-3):',
    sortInput(input).slice(-3),
  );
  return sortInput(input)
    .slice(-3)
    .reduce((res, [val]) => {
      return res * val;
    }, 1);
}

if (import.meta.main) {
  const input = readFileSync(join(import.meta.dir, 'input.txt'), 'utf-8');
  console.time('Part 1');
  console.log('Part 1:', part1(input));
  console.timeEnd('Part 1');
  console.time('Part 2');
  console.log('Part 2:', part2(input));
  console.timeEnd('Part 2');
}
