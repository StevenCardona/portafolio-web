/** Address of the logo of an AI tool, from the file name written in sections/hero.json. */
export function getAiToolLogoPath(file: string): string {
  return `/media/ai-tools/${file}`;
}
