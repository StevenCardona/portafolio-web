import { globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/** What each area may import (docs/context/frontend/architecture.md §6). */
const allowedAreas: Record<string, string[]> = {
  app: ['modules', 'content', 'shared', 'i18n'],
  modules: ['modules', 'content', 'shared', 'i18n'],
  shared: ['content', 'shared', 'i18n'],
  content: ['content'],
  i18n: ['i18n'],
};

type ImportedFile = { file: string; area: string; moduleName: string; target: string };

function listImports(): ImportedFile[] {
  const files = globSync('src/**/*.{ts,tsx}').map((file) => file.replaceAll('\\', '/'));

  return files.flatMap((file) => {
    const [, area = '', moduleName = ''] = file.split('/');
    const source = readFileSync(file, 'utf8');
    const targets = [...source.matchAll(/from '@\/([^']+)'/g)].map(([, target = '']) => target);

    return targets.map((target) => ({ file, area, moduleName, target }));
  });
}

function isAllowed({ area, moduleName, target }: ImportedFile): boolean {
  const [targetArea = '', targetModule] = target.split('/');
  const areaRules = allowedAreas[area];

  if (!areaRules) {
    return true;
  }

  const isOtherModule = area === 'modules' && targetArea === 'modules' && targetModule !== moduleName;

  // The home composes the sections of the other modules
  if (isOtherModule && moduleName !== 'home') {
    return false;
  }

  return areaRules.includes(targetArea);
}

describe('architecture', () => {
  it('only has imports allowed between areas', () => {
    const imports = listImports();
    const forbidden = imports.filter((entry) => !isAllowed(entry)).map(({ file, target }) => `${file} → ${target}`);

    expect(imports.length).toBeGreaterThan(0);
    expect(forbidden).toEqual([]);
  });
});
