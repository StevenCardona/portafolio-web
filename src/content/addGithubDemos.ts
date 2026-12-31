import type { Project } from '@/content/schemas/projectSchema';

/** A project without `demo` in its file takes the website of its repository. What content/ says always wins. */
export function addGithubDemos(projects: Project[], websites: Map<string, string>): Project[] {
  return projects.map((project) => {
    const website = project.repo && websites.get(project.repo);

    if (project.demo || !website) {
      return project;
    }

    return { ...project, demo: { kind: 'live', url: website } };
  });
}
