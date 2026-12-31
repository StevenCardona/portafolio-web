import { afterEach, describe, expect, it, vi } from 'vitest';
import { addGithubDemos } from '@/content/addGithubDemos';
import { fetchGithubWebsites } from '@/content/fetchGithubWebsites';
import type { Project } from '@/content/schemas/projectSchema';

const repo = 'https://github.com/StevenCardona/grocify-app';
const project: Project = {
  slug: 'grocify',
  name: 'Grocify',
  group: 'learning',
  order: 1,
  featured: false,
  summary: { es: 'Compras', en: 'Shopping' },
  stack: ['expo'],
  repo,
  media: { cover: null },
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('addGithubDemos', () => {
  const websites = new Map([[repo, 'https://grocify.example.com']]);

  it('takes the website of the repository when the file has no demo', () => {
    const [grocify] = addGithubDemos([project], websites);

    expect(grocify?.demo).toEqual({ kind: 'live', url: 'https://grocify.example.com' });
  });

  it('respects what the file says', () => {
    const [grocify] = addGithubDemos([{ ...project, demo: { kind: 'none' } }], websites);

    expect(grocify?.demo).toEqual({ kind: 'none' });
  });
});

describe('fetchGithubWebsites', () => {
  it('keeps only secure websites', async () => {
    const repositories = [
      { html_url: repo, homepage: 'https://grocify.example.com' },
      { html_url: 'https://github.com/StevenCardona/a', homepage: 'http://a.example.com' },
      { html_url: 'https://github.com/StevenCardona/b', homepage: '' },
      { html_url: 'https://github.com/StevenCardona/c', homepage: null },
    ];
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(repositories));

    const websites = await fetchGithubWebsites('https://github.com/StevenCardona');

    expect([...websites]).toEqual([[repo, 'https://grocify.example.com']]);
  });

  it('goes on without GitHub, with a warning', async () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));

    const websites = await fetchGithubWebsites('https://github.com/StevenCardona');

    expect(websites.size).toBe(0);
    expect(warning).toHaveBeenCalledOnce();
  });
});
