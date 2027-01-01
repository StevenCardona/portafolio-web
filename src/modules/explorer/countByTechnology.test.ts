import { describe, expect, it } from 'vitest';
import type { Technology } from '@/content/schemas/technologySchema';
import { countByTechnology } from '@/modules/explorer/countByTechnology';

const react: Technology = { id: 'react', name: 'React', area: 'frontend' };
const postgres: Technology = { id: 'postgresql', name: 'PostgreSQL', area: 'data' };
const redis: Technology = { id: 'redis', name: 'Redis', area: 'data' };

describe('countByTechnology', () => {
  it('counts a project under every technology it uses and leaves out the unused ones', () => {
    const projects = [{ stack: ['react', 'postgresql'] }, { stack: ['react'] }];

    expect(countByTechnology(projects, [react, postgres, redis])).toEqual([
      { technology: react, count: 2 },
      { technology: postgres, count: 1 },
    ]);
  });
});
