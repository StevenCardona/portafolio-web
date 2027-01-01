import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const slugs = [
  'carledger',
  'askai',
  'prepwise',
  'asdeoccidente',
  'ecuestriando',
  'order-flow',
  'hire-route',
  'meza',
  'wtw-task-manager',
  'unblock',
];
const slugsWithAi = ['carledger', 'askai', 'prepwise', 'hire-route', 'unblock'];
const clientSlugs = ['asdeoccidente', 'ecuestriando'];

/** The motion is downloaded after the page: the camera has taken over when the scene has its own transform */
async function openProject(page: Page, address: string) {
  await page.goto(address);
  await expect(page.locator('[data-studio-stage]')).toHaveAttribute('style', /transform/);
}

function getIndexLinks(page: Page, label = 'Secciones del proyecto') {
  return page.getByRole('navigation', { name: label }).getByRole('link');
}

/** Monitors whose text is taller than their screen. On phones they are laid out when the camera approaches. */
function findCutPanes(page: Page) {
  return page.evaluate(() => {
    document.querySelectorAll<HTMLElement>('[data-screen]').forEach((screen) => {
      screen.style.contentVisibility = 'visible';
    });
    const panes = [...document.querySelectorAll('[data-pane]')];

    return panes
      .filter((pane) => pane.scrollHeight > pane.clientHeight)
      .map((pane) => `${pane.getAttribute('data-pane')}: ${pane.scrollHeight} > ${pane.clientHeight}`);
  });
}

/** Names that do not fit in their place */
function findCutNames(page: Page) {
  return page
    .locator('h1, [data-next-name]')
    .evaluateAll((names) =>
      names.filter((name) => name.scrollWidth > name.clientWidth).map((name) => name.textContent),
    );
}

for (const slug of slugs) {
  test(`${slug} has its page, complete, in both languages`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));

    for (const [address, label, language] of [
      [`/proyectos/${slug}`, 'Secciones del proyecto', 'es'],
      [`/en/projects/${slug}`, 'Sections of the project', 'en'],
    ] as const) {
      await openProject(page, address);
      const name = await page.getByRole('heading', { level: 1 }).innerText();

      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page).toHaveTitle(`${name} · Steven Cardona`);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp(`${address}$`));
      await expect(page.locator('#ia')).toHaveCount(slugsWithAi.includes(slug) ? 1 : 0);
      await expect(getIndexLinks(page, label)).toHaveCount(slugsWithAi.includes(slug) ? 6 : 5);
      expect(await findCutPanes(page), address).toEqual([]);
      expect(await findCutNames(page)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
    }

    if (clientSlugs.includes(slug)) {
      await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0);
    }

    expect(errors).toEqual([]);
  });

  test(`the index of ${slug} works with the keyboard and marks the block being read`, async ({ page }) => {
    await openProject(page, `/proyectos/${slug}`);
    const links = await getIndexLinks(page).all();

    for (const link of links) {
      const id = (await link.getAttribute('href'))?.slice(1);

      await link.focus();
      // The smooth scroll learns about the jump to the focused link one frame later; nobody presses Enter before
      await page.waitForTimeout(100);
      await page.keyboard.press('Enter');
      await expect(page.locator(`#${id} h2`)).toBeInViewport();
      await expect(link).toHaveAttribute('aria-current', 'true');
      await expect(link).toBeInViewport({ ratio: 1 });
      await expect(page.locator('nav [aria-current=true]')).toHaveCount(1);
    }
  });
}

test('an unknown project, or one without a page, is a 404 in its language', async ({ page }) => {
  for (const [address, title] of [
    ['/proyectos/no-existe', 'Esta página no existe'],
    ['/proyectos/azura', 'Esta página no existe'],
    ['/en/projects/not-here', "This page doesn't exist"],
  ] as const) {
    const response = await page.goto(address);

    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
  }
});

test('the language switch goes to the same project and block', async ({ page }) => {
  await openProject(page, '/proyectos/askai');
  await page.locator('#arquitectura').evaluate((block) => block.scrollIntoView({ behavior: 'instant' }));
  await page.getByRole('link', { name: 'English' }).click();

  await expect(page).toHaveURL('/en/projects/askai#arquitectura');
  await expect(page.getByRole('heading', { level: 2, name: 'Architecture' })).toBeInViewport();
});

test('the next project follows the gallery and the last one leads to the first', async ({ page }) => {
  await page.goto('/proyectos/carledger');
  await expect(page.locator('[data-next-project]')).toHaveAttribute('href', '/proyectos/askai');

  await page.goto('/en/projects/unblock');
  await expect(page.locator('[data-next-project]')).toHaveAttribute('href', '/en/projects/carledger');
});

test('the camera ends inside the monitor, with the product filling the window', async ({ page }) => {
  await openProject(page, '/proyectos/carledger');
  await page.locator('[data-project-track]').evaluate((track) => {
    window.scrollTo({ top: track.clientHeight - window.innerHeight, behavior: 'instant' });
  });
  const { width, height } = page.viewportSize() ?? { width: 0, height: 0 };

  await expect
    .poll(async () => Math.round((await page.locator('[data-showcase]').boundingBox())?.width ?? 0))
    .toBeGreaterThanOrEqual(width - 1);
  expect((await page.locator('[data-showcase]').boundingBox())?.height).toBeGreaterThanOrEqual(height - 1);
});

test.describe('with reduced motion', () => {
  test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: 'reduce' }));

  test('the texts of the monitors are below a still scene', async ({ page }) => {
    await page.goto('/proyectos/carledger', { waitUntil: 'networkidle' });
    const scene = await page.locator('[data-studio-view]').boundingBox();
    const summary = await page.locator('[data-project-summary]').boundingBox();

    await expect(page.locator('[data-studio-stage]')).not.toHaveAttribute('style', /transform/);
    expect(summary?.y).toBeGreaterThanOrEqual((scene?.y ?? 0) + (scene?.height ?? 0));
    expect(summary?.height).toBeGreaterThan(300);
  });

  for (const address of ['/proyectos/carledger', '/en/projects/asdeoccidente']) {
    test(`${address} has no accessibility problems`, async ({ page }) => {
      await page.goto(address, { waitUntil: 'networkidle' });
      const { violations } = await new AxeBuilder({ page }).analyze();

      expect(violations).toEqual([]);
    });
  }
});
