import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

const { career, education } = JSON.parse(readFileSync('content/timeline.json', 'utf8'));
const { cvs, certificates } = JSON.parse(readFileSync('content/documents.json', 'utf8'));

function getSceneryColor(page: Page) {
  return page.locator('[data-scenery]').evaluate((scenery) => getComputedStyle(scenery).backgroundColor);
}

function getLayerOpacity(page: Page, layer: string) {
  return page.locator(`[data-layer=${layer}]`).evaluate((element) => Number(getComputedStyle(element).opacity));
}

const languages = [
  {
    path: '/',
    role: 'junio de 2022 a marzo de 2026, 3 años y 10 meses',
    company: '1 año y 2 meses',
    current: /^abril de 2026 a hoy, /,
  },
  {
    path: '/en',
    role: 'June 2022 to March 2026, 3 years and 10 months',
    company: '1 year and 2 months',
    current: /^April 2026 to today, /,
  },
];

for (const { path, role, company, current } of languages) {
  test(`the career at ${path} is grouped by company, with its dates and its time`, async ({ page }) => {
    await page.goto(path);
    const companies = page.locator('#trayectoria article');

    await expect(companies).toHaveCount(career.length);
    for (const [index, { organization, roles }] of career.entries()) {
      await expect(companies.nth(index).getByRole('heading', { level: 3 })).toHaveText(organization);
      await expect(companies.nth(index).getByRole('heading', { level: 4 })).toHaveCount(roles.length);
      await expect(companies.nth(index).locator('[data-career-line]')).toHaveCount(1);
    }

    await expect(companies.nth(0).getByText(role)).toBeVisible();
    await expect(companies.nth(0).getByText(current)).toBeVisible();
    await expect(companies.nth(1).locator('header').getByText(company)).toBeVisible();
  });
}

test('the line of a company lights its roles when the scroll reaches them', async ({ page }) => {
  await page.goto('/');
  const firstLight = page.locator('[data-career-light]').first();
  const lastLight = page.locator('[data-career-light]').last();

  await page.locator('#trayectoria').evaluate((section) => section.scrollIntoView());

  await expect(firstLight).toHaveCSS('opacity', '1');
  await expect(lastLight).toHaveCSS('opacity', '0');
});

test('the studies show every degree and certificate, and a card is a link only when it has a file', async ({
  page,
}) => {
  await page.goto('/');
  const studies = page.locator('#estudios');

  for (const { title } of education) {
    await expect(studies.getByRole('heading', { name: title.es })).toBeVisible();
  }

  await expect(studies.locator('[data-certificate]')).toHaveCount(certificates.length);
  await expect(studies.getByRole('link')).toHaveCount(
    certificates.filter(({ file }: { file?: string }) => file).length,
  );
});

test('the contact leads to the right addresses and downloads both CVs', async ({ page }) => {
  await page.goto('/');
  const contact = page.locator('#contacto');

  await expect(contact.getByRole('link', { name: 'stevencardona.2021@gmail.com' })).toHaveAttribute(
    'href',
    'mailto:stevencardona.2021@gmail.com',
  );
  await expect(contact.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
    'href',
    /^https:\/\/wa\.me\/573118489480\?text=Hola%20Steven/,
  );

  for (const [index, name] of ['CV en español', 'CV en inglés'].entries()) {
    const download = page.waitForEvent('download');
    await contact.getByRole('link', { name }).click();

    expect((await download).suggestedFilename()).toBe(cvs[index].file.split('/').at(-1));
  }
});

test('the background goes from night to dawn, and back', async ({ page }) => {
  await page.goto('/');
  const night = await getSceneryColor(page);

  for (const [id, layer] of [
    ['trayectoria', 'lights'],
    ['estudios', 'coast'],
  ] as const) {
    // Past its beginning, where its picture is complete
    await page.locator(`#${id}`).evaluate((section) => {
      const { top, height } = section.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + top + (height - window.innerHeight) / 2, behavior: 'instant' });
    });

    await expect.poll(() => getLayerOpacity(page, layer)).toBeGreaterThan(0.9);
    await expect.poll(() => getSceneryColor(page)).not.toBe(night);
  }

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect.poll(() => getSceneryColor(page)).toBe(night);
  await expect.poll(() => getLayerOpacity(page, 'lights')).toBe(0);
});

test('the footer is over the end of the contact section', async ({ page }) => {
  for (const width of [320, 390, 861, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const contactEnd = await page.locator('#contacto').evaluate((section) => section.getBoundingClientRect().bottom);
    const footerEnd = await page.getByRole('contentinfo').evaluate((footer) => footer.getBoundingClientRect().bottom);

    expect(Math.abs(contactEnd - footerEnd), `at ${width} px`).toBeLessThanOrEqual(1);
  }
});
