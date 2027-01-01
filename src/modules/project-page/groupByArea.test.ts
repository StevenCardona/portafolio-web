import { describe, expect, it } from 'vitest';
import type { Technology } from '@/content/schemas/technologySchema';
import { groupByArea } from '@/modules/project-page/groupByArea';

const postgres: Technology = { id: 'postgresql', name: 'PostgreSQL', area: 'data' };
const react: Technology = { id: 'react', name: 'React', area: 'frontend' };
const tailwind: Technology = { id: 'tailwind', name: 'Tailwind CSS', area: 'frontend' };

describe('groupByArea', () => {
  it('follows the order of the areas and leaves out the empty ones', () => {
    expect(groupByArea([postgres, react, tailwind])).toEqual([
      { area: 'frontend', technologies: [react, tailwind] },
      { area: 'data', technologies: [postgres] },
    ]);
  });
});
