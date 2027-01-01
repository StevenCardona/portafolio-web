import type { Project } from '@/content/schemas/projectSchema';
import type { Technology } from '@/content/schemas/technologySchema';

export type TechnologyCount = { technology: Technology; count: number };

/** How many projects use each technology. A project counts under every one it uses; the unused ones are left out. */
export function countByTechnology(projects: Pick<Project, 'stack'>[], technologies: Technology[]): TechnologyCount[] {
  const counts = technologies.map((technology) => ({
    technology,
    count: projects.filter(({ stack }) => stack.includes(technology.id)).length,
  }));

  return counts.filter(({ count }) => count > 0);
}
