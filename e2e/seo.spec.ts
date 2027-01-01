import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import sharp from 'sharp';

type Project = { slug: string; featured: boolean };

const projects: Project[] = readdirSync('content/projects').map((slug) => ({
  slug,
  ...JSON.parse(readFileSync(`content/projects/${slug}/project.json`, 'utf8')),
}));
const pages = [
  { es: '/', en: '/en', name: 'home' },
  ...projects
    .filter(({ featured }) => featured)
    .map(({ slug }) => ({ es: `/proyectos/${slug}`, en: `/en/projects/${slug}`, name: slug })),
];

test('the sitemap lists every page in both languages, and robots.txt leads to it', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const robots = await (await request.get('/robots.txt')).text();
  const addresses = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, address = '']) => new URL(address).pathname);

  expect(addresses.toSorted()).toEqual(pages.flatMap(({ es, en }) => [es, en]).toSorted());
  expect(robots).toMatch(/Allow: \/\n/);
  expect(robots).toMatch(/Sitemap: http.*\/sitemap\.xml/);
});

for (const locale of ['es', 'en'] as const) {
  test(`every page in ${locale} has its title, its description, its social image and valid data`, async ({
    page,
    request,
  }) => {
    test.slow();
    const titles = new Set<string>();

    for (const pageAddresses of pages) {
      const address = pageAddresses[locale];
      await page.goto(address, { waitUntil: 'domcontentloaded' });
      const getMeta = (key: string) =>
        page.locator(`meta[property="${key}"], meta[name="${key}"]`).getAttribute('content');
      const image = new URL((await getMeta('og:image')) ?? '');
      const response = await request.get(image.pathname);
      const picture = await response.body();
      const { format, width, height } = await sharp(picture).metadata();

      titles.add(await page.title());
      expect(await getMeta('og:title'), address).toBe(await page.title());
      expect(await getMeta('og:description'), address).toBe(await getMeta('description'));
      expect((await getMeta('description'))?.length, address).toBeGreaterThan(50);
      expect(await getMeta('twitter:card'), address).toBe('summary_large_image');
      expect(image.pathname).toBe(`/social/${locale}/${pageAddresses.name}.jpg`);
      expect([format, width, height], address).toEqual(['jpeg', 1200, 630]);
      // WhatsApp leaves out heavy previews
      expect(picture.byteLength, address).toBeLessThan(300_000);

      const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '');
      const types = data['@graph'].map((entity: { '@type': string }) => entity['@type']);
      expect(types, address).toEqual(
        pageAddresses.name === 'home' ? ['Person', 'WebSite'] : ['CreativeWork', 'BreadcrumbList'],
      );
    }

    expect(titles.size).toBe(pages.length);
  });
}

test('an unknown address is not indexed', async ({ page }) => {
  await page.goto('/no-existe');

  await expect(page.locator('meta[name=robots]').first()).toHaveAttribute('content', /noindex/);
});
