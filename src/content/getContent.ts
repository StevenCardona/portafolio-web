import 'server-only';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { cache } from 'react';
import { parseContent, type Content } from '@/content/parseContent';
import { readContentFiles } from '@/content/readContentFiles';

const publicFolder = join(process.cwd(), 'public');

/** Everything content/ says, validated. For the projects use getAllProjects, which adds their demos from GitHub. */
export const getContent = cache((): Content => {
  const files = readContentFiles();

  return parseContent(files, (path) => existsSync(join(publicFolder, path)));
});
