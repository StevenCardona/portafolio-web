import { z } from 'zod';

const repositoriesSchema = z.array(z.object({ html_url: z.string(), homepage: z.string().nullable() }));
const timeoutInMilliseconds = 5000;

/**
 * Website that each public repository declares on GitHub, by the address of the repository (D-33).
 * If GitHub does not answer, the build goes on with what content/ says.
 */
export async function fetchGithubWebsites(profileUrl: string): Promise<Map<string, string>> {
  const user = new URL(profileUrl).pathname.slice(1);

  try {
    const response = await fetch(`https://api.github.com/users/${user}/repos?per_page=100`, {
      // Next.js would reuse the answer of an older build
      cache: 'no-store',
      signal: AbortSignal.timeout(timeoutInMilliseconds),
    });

    if (!response.ok) {
      throw new Error(`status ${response.status}`);
    }

    const repositories = repositoriesSchema.parse(await response.json());
    const websites = repositories.flatMap(({ html_url: repo, homepage }): [string, string][] =>
      homepage?.startsWith('https://') ? [[repo, homepage]] : [],
    );

    return new Map(websites);
  } catch (error) {
    console.warn('GitHub did not answer: demos come only from content/.', error);

    return new Map();
  }
}
