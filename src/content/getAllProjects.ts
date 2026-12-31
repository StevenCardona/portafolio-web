import 'server-only';
import { addGithubDemos } from '@/content/addGithubDemos';
import { fetchGithubWebsites } from '@/content/fetchGithubWebsites';
import { getContent } from '@/content/getContent';
import type { Project } from '@/content/schemas/projectSchema';

let githubWebsites: ReturnType<typeof fetchGithubWebsites> | undefined;

/** Every project in order. Only for prerendered pages: it asks GitHub, once per build process. */
export async function getAllProjects(): Promise<Project[]> {
  const { projects, site } = getContent();
  githubWebsites ??= fetchGithubWebsites(site.contact.github);

  return addGithubDemos(projects, await githubWebsites);
}
