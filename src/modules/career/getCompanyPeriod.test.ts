import { describe, expect, it } from 'vitest';
import { getCompanyPeriod } from '@/modules/career/getCompanyPeriod';

describe('getCompanyPeriod', () => {
  it('joins consecutive roles, and a current one has no end', () => {
    const roles = [
      { start: '2026-04', end: null },
      { start: '2022-06', end: '2026-03' },
    ];

    expect(getCompanyPeriod(roles)).toEqual({ start: '2022-06', end: null });
  });

  it('counts roles that overlap only once', () => {
    const roles = [
      { start: '2025-08', end: '2025-11' },
      { start: '2024-12', end: '2026-01' },
    ];

    expect(getCompanyPeriod(roles)).toEqual({ start: '2024-12', end: '2026-01' });
  });
});
