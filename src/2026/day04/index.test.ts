import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { solve, part1, part2 } from './index';

const sample1 = readFileSync(join(import.meta.dir, 'sample01.txt'), 'utf-8');
const sample2 = readFileSync(join(import.meta.dir, 'sample02.txt'), 'utf-8');

// Paste the sample input into sample.txt, then fill these in from the
// worked example on https://adventofcode.com/2026/day/4
const SAMPLE_PART_1: number | undefined = 16;
const SAMPLE_PART_2: number | undefined = 16;

describe('2026 day 04', () => {
  test.skipIf(sample1.trim() === '' || SAMPLE_PART_1 === undefined)(
    'part1 matches the sample answer',
    () => {
      expect(part1(sample1)).toBe(SAMPLE_PART_1!);
    },
  );

  test.skipIf(sample2.trim() === '' || SAMPLE_PART_2 === undefined)(
    'part2 matches the sample answer',
    () => {
      expect(part2(sample2)).toBe(SAMPLE_PART_2!);
    },
  );

  describe('Part one', () => {
    test('handles a full set of instructions', () => {
      expect(solve('rgbrgbrgbr')).toBe(3);
    });

    test('handles an unknown instruction', () => {
      expect(solve('?rv')).toBe(2);
    });

    test.each([
      ['o??v???y', 5],
      ['??bg?v??', 4],
    ])('solve($input) = $result', (input, result) => {
      expect(solve(input)).toBe(result);
    });
  });
});
