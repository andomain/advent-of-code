// https://adventofcode.com/2026/day/2
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const path = 'roygbv';
const optimalPath = 'rvbgyo';

const applyInstructions = (instructions: string[]) =>
  instructions.reduce(
    (result, nextStep) => {
      const nextIndex = path.indexOf(nextStep);
      const { current, totalDistance } = result;

      const distance =
        nextIndex > current
          ? nextIndex - current
          : path.length - current + nextIndex;

      return { current: nextIndex, totalDistance: totalDistance + distance };
    },
    { current: 0, totalDistance: 0 },
  );

export function part1(input: string): number {
  const instructions = input.trim().split('');

  const result = applyInstructions(instructions);

  return result.totalDistance;
}

export function part2(input: string): number {
  const instructionCount = input
    .trim()
    .split('')
    .reduce<Map<string, number>>((lookup, step) => {
      const current = lookup.getOrInsert(step, 0);

      return lookup.set(step, current + 1);
    }, new Map());

  const instructions = optimalPath
    .split('')
    .flatMap((val) => val.repeat(instructionCount.get(val) || 0))
    .join('')
    .split('');
  const result = applyInstructions(instructions);

  return result.totalDistance;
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
