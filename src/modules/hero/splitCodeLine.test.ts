import { describe, expect, it } from 'vitest';
import { readContentFiles } from '@/content/readContentFiles';
import type { Hero } from '@/content/schemas/heroSchema';
import { splitCodeLine } from '@/modules/hero/splitCodeLine';

function describeParts(line: string) {
  return splitCodeLine(line).map(({ kind, text }) => `${kind}:${text}`);
}

describe('splitCodeLine', () => {
  it('colours comments, names, keywords and texts', () => {
    expect(describeParts('// const steven')).toEqual(['comment:// const steven']);
    expect(describeParts('const steven = {')).toEqual(['keyword:const', 'plain: ', 'identifier:steven', 'plain: = {']);
    expect(describeParts("  empresa: 'Platec',")).toEqual(['plain:  empresa: ', "string:'Platec'", 'plain:,']);
  });

  it('keeps every character of the real file', () => {
    const { screens } = readContentFiles()['sections/hero.json'] as Hero;
    const lines = [...screens.editor.code.es, ...screens.editor.code.en];

    for (const line of lines) {
      const parts = splitCodeLine(line);

      expect(parts.map(({ text }) => text).join('')).toBe(line);
    }
  });
});
