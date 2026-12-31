import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseContent, type ContentFiles } from '@/content/parseContent';
import { readContentFiles } from '@/content/readContentFiles';

const realFiles = readContentFiles();
const publicFileExists = (path: string) => existsSync(`public${path}`);

/** Real content with one field changed; `undefined` removes it. */
function changeField(file: string, path: string, value: unknown): ContentFiles {
  const files = structuredClone(realFiles);
  const keys = path.split('.');
  const lastKey = keys.pop() ?? '';
  const parent = keys.reduce(
    (object, key) => object[key] as Record<string, unknown>,
    files[file] as Record<string, unknown>,
  );

  if (value === undefined) {
    delete parent[lastKey];
  } else {
    parent[lastKey] = value;
  }

  return files;
}

const askai = 'projects/askai/project.json';

describe('parseContent', () => {
  it('accepts the real content', () => {
    const content = parseContent(realFiles, publicFileExists);

    expect(content.projects).toHaveLength(35);
    expect(content.projects.filter((project) => project.featured)).toHaveLength(10);
  });

  it.each([
    ['a missing translation', askai, 'tagline.en', undefined, 'content/projects/askai/project.json › tagline.en:'],
    ['an empty text', askai, 'page.goal.es', ' ', 'askai/project.json › page.goal.es:'],
    ['a misspelled field', askai, 'taglin', 'x', 'askai/project.json › : Unrecognized key: "taglin"'],
    ['a featured project without its page', askai, 'page', undefined, 'askai/project.json › page:'],
    ['an unknown technology', askai, 'stack.0', 'reactt', 'askai/project.json › stack.0: unknown technology "reactt"'],
    ['a repeated technology', askai, 'stack.1', 'react', 'askai/project.json › stack.1: "react" is repeated'],
    ['a missing picture', askai, 'media.cover.file', 'no.webp', 'public/media/projects/askai/no.webp not found'],
    ['an order used twice', askai, 'order', 1, 'order 1 is used by'],
    [
      'an insecure address',
      askai,
      'repo',
      'http://github.com/x',
      'askai/project.json › repo: must be an https address',
    ],
    ['an unreadable accent', askai, 'theme.accent', '#1a1450', 'askai/project.json › theme.accent: contrast 1.'],
    ['a live demo without address', askai, 'demo', { kind: 'live' }, 'askai/project.json › demo.url:'],
    [
      'code of a client',
      'projects/ecuestriando/project.json',
      'repo',
      'https://github.com/x/y',
      'ecuestriando/project.json › repo: client projects do not link their code',
    ],
    ['a repeated technology id', 'stack.json', '1.id', 'react', 'content/stack.json: "react" is repeated'],
    [
      'an invalid month',
      'timeline.json',
      'career.0.roles.0.start',
      '2026-13',
      'career.0.roles.0.start: must be YYYY-MM',
    ],
    [
      'a role that ends before it starts',
      'timeline.json',
      'career.2.roles.0.end',
      '2022-01',
      '2022-01 is before 2022-03',
    ],
    ['roles out of order', 'timeline.json', 'career.0.roles.0.start', '2020-01', 'roles go from newest to oldest'],
    ['a study that ends before it starts', 'timeline.json', 'education.0.end', 2020, 'education.0.end: 2020 is before'],
    ['a missing document', 'documents.json', 'cvs.0.file', 'cv/no.pdf', 'public/documents/cv/no.pdf not found'],
    ['a missing logo', 'sections/hero.json', 'aiTools.0.logo', 'no.svg', 'public/media/ai-tools/no.svg not found'],
  ])('rejects %s', (_, file, path, value, message) => {
    const files = changeField(file, path, value);

    expect(() => parseContent(files, publicFileExists)).toThrow(message);
  });

  it('rejects a folder name that is not kebab-case', () => {
    const files = { ...realFiles, 'projects/My App/project.json': realFiles['projects/word-game/project.json'] };

    expect(() => parseContent(files, publicFileExists)).toThrow('content/projects/My App: the folder name');
  });

  it('rejects a missing file', () => {
    const { 'site.json': _site, ...files } = realFiles;

    expect(() => parseContent(files, publicFileExists)).toThrow('content/site.json: the file is missing');
  });

  it('lists every problem at once', () => {
    const files = { ...changeField(askai, 'order', -1), ...{ 'documents.json': {} } };

    expect(() => parseContent(files, publicFileExists)).toThrow(/askai[^]*order[^]*|documents[^]*cvs/);
    expect(() => parseContent(files, publicFileExists)).toThrow('3 problem(s)');
  });
});
