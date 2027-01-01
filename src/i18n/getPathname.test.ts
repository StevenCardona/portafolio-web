import { describe, expect, it } from 'vitest';
import { getPathname, type PageHref } from '@/i18n/getPathname';

const cases: [PageHref, 'es' | 'en', string][] = [
  ['/', 'es', '/'],
  ['/', 'en', '/en'],
  ['/projects/askai', 'es', '/proyectos/askai'],
  ['/projects/askai', 'en', '/en/projects/askai'],
];

describe('getPathname', () => {
  it.each(cases)('%s in %s is %s', (href, locale, address) => {
    expect(getPathname({ href, locale })).toBe(address);
  });
});
