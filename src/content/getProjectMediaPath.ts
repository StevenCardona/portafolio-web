/** Address of a picture of a project, from the file name written in its project.json. */
export function getProjectMediaPath(slug: string, file: string): string {
  return `/media/projects/${slug}/${file}`;
}
