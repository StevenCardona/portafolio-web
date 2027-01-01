import type { Project } from '@/content/schemas/projectSchema';
import type { Technology } from '@/content/schemas/technologySchema';

/** The technologies of a project, in the order its file lists them. */
export function getProjectTechnologies({ stack }: Pick<Project, 'stack'>, technologies: Technology[]): Technology[] {
  return stack.flatMap((id) => technologies.filter((technology) => technology.id === id));
}
