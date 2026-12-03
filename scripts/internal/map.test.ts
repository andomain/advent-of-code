import { expect, test } from 'bun:test';

test('Map.getOrInsert inserts missing values without replacing existing values', () => {
  const map = new Map<string, number>();
  const inserted: number = map.getOrInsert('key', 0);

  expect(inserted).toBe(0);
  expect(map.getOrInsert('key', 1)).toBe(0);
  expect(map.get('key')).toBe(0);
});

test('Map.getOrInsert preserves an existing undefined value', () => {
  const map = new Map<string, number | undefined>([['key', undefined]]);

  expect(map.getOrInsert('key', 1)).toBeUndefined();
  expect(map.get('key')).toBeUndefined();
  expect(map.has('key')).toBe(true);
});
