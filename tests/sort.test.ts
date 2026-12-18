import { describe, it, expect } from 'vitest';
import { byOrder, newestFirst } from '../src/lib/sort';

describe('byOrder', () => {
  it('sorts ascending without mutating the input', () => {
    const input = [{ order: 3 }, { order: 1 }, { order: 2 }];
    expect(byOrder(input).map((i) => i.order)).toEqual([1, 2, 3]);
    expect(input.map((i) => i.order)).toEqual([3, 1, 2]);
  });
});

describe('newestFirst', () => {
  it('sorts by year descending', () => {
    expect(
      newestFirst([{ year: 2024 }, { year: 2026 }, { year: 2025 }]).map((i) => i.year),
    ).toEqual([2026, 2025, 2024]);
  });
});
