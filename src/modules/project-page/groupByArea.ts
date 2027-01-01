import { technologyAreas, type Technology } from '@/content/schemas/technologySchema';

export type TechnologyGroup = { area: Technology['area']; technologies: Technology[] };

/** The technologies of a project in the order of the areas, without the empty ones. */
export function groupByArea(technologies: Technology[]): TechnologyGroup[] {
  const groups = technologyAreas.map((area) => ({
    area,
    technologies: technologies.filter((technology) => technology.area === area),
  }));

  return groups.filter((group) => group.technologies.length > 0);
}
