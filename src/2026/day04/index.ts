// https://adventofcode.com/2026/day/4
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const UNKNOWN = '?';

const testWindow = (input: string, windowLength: number) => {
  for (let i = 0; i < windowLength; i++) {
    let position = i;
    let baseChar = input[position];

    while (position < input.length) {
      const testChar = input[position];
      if (baseChar === UNKNOWN) {
        baseChar = testChar;
      }

      if (testChar !== UNKNOWN && testChar !== baseChar) {
        return false;
      }
      position += windowLength;
    }
  }

  return true;
};

export const solve = (input: string): number => {
  for (let window = 1; window < input.length; window += 1) {
    if (testWindow(input, window)) {
      return window;
    }
  }
  return input.length;
};

export function part1(input: string): number {
  return input
    .split('\n')
    .filter(Boolean)
    .reduce((sum, row) => sum + solve(row), 0);
}

export function part2(input: string): number {
  return solve(input.split('\n').filter(Boolean).join(''));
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
