import { expect, test } from '@playwright/test';

const clientSlugs = ['asdeoccidente', 'ecuestriando', 'ancestral-wisdom-journeys', 'sanar-raices'];

for (const path of ['/', '/en']) {
  test(`every project is listed at ${path}, with its pictures`, async ({ page }) => {
    await page.goto(path);
    const cards = page.locator('#tecnologias [data-project]');

    await expect(cards).toHaveCount(35);
    await page.getByRole('button', { name: /^(Ver los|View all) 35/ }).click();

    for (const picture of await cards.locator('img').all()) {
      await picture.scrollIntoViewIfNeeded();
      await expect(picture).toHaveJSProperty('complete', true);
      expect(await picture.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    }
  });

  test(`the page at ${path} never links the code of a client`, async ({ request }) => {
    const html = await (await request.get(path)).text();

    for (const slug of clientSlugs) {
      expect(html).not.toMatch(new RegExp(`github\\.com/[^"]*${slug}`, 'i'));
    }
  });
}

test('links to demos and code open safely in a new tab', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('#tecnologias a');

  expect(await links.count()).toBeGreaterThan(30);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(link).toHaveAttribute('href', /^(https:\/\/|\/proyectos\/)/);
  }
});

test('both CVs can be downloaded', async ({ request }) => {
  for (const language of ['es', 'en']) {
    const response = await request.get(`/documents/cv/steven-cardona-${language}.pdf`);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/pdf');
  }
});
