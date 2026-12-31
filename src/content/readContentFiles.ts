import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ContentFiles } from '@/content/parseContent';

const contentFolder = join(process.cwd(), 'content');

export function readContentFiles(): ContentFiles {
  const paths = globSync('**/*.json', { cwd: contentFolder }).map((path) => path.replaceAll('\\', '/'));
  const entries = paths.map((path) => [path, readJson(path)]);

  return Object.fromEntries(entries);
}

function readJson(path: string): unknown {
  const text = readFileSync(join(contentFolder, path), 'utf8');

  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`content/${path} is not valid JSON`, { cause: error });
  }
}
