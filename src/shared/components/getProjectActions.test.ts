import { describe, expect, it } from 'vitest';
import { parseContent } from '@/content/parseContent';
import { readContentFiles } from '@/content/readContentFiles';
import { getProjectActions } from '@/shared/components/getProjectActions';

const { projects } = parseContent(readContentFiles(), () => true);

function getKinds(slug: string) {
  const project = projects.find((candidate) => candidate.slug === slug);

  return project ? getProjectActions(project).map((action) => action.kind) : null;
}

describe('getProjectActions', () => {
  it('shows demo and code when both are public', () => {
    expect(getKinds('azura')).toEqual(['viewDemo', 'viewCode']);
  });

  it('shows only the code when there is no demo', () => {
    expect(getKinds('carledger')).toEqual(['viewCode']);
  });

  it('shows nothing for private code without a demo', () => {
    expect(getKinds('stars-users')).toEqual([]);
  });

  it('never shows the code of a client, even with an address by mistake', () => {
    const clients = projects.filter((project) => project.group === 'client');
    const clientsWithCode = clients.map((client) => ({ ...client, repo: 'https://github.com/x/y' }));
    const kinds = clientsWithCode.flatMap(getProjectActions).map((action) => action.kind);

    expect(clients).toHaveLength(4);
    expect(kinds).toEqual(['viewDemo', 'viewDemo', 'viewDemo', 'viewDemo']);
  });
});
