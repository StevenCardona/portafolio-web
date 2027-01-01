import { describe, expect, it } from 'vitest';
import { countMonths } from '@/modules/career/countMonths';

describe('countMonths', () => {
  it('counts the first and the last month', () => {
    expect(countMonths('2022-03', '2022-05')).toBe(3);
    expect(countMonths('2022-03', '2022-03')).toBe(1);
  });

  it('crosses the years', () => {
    expect(countMonths('2024-12', '2026-01')).toBe(14);
    expect(countMonths('2022-06', '2026-03')).toBe(46);
  });
});
