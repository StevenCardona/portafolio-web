import { expect, test, type Page } from '@playwright/test';

const clientSlugs = ['asdeoccidente', 'ecuestriando'];

/** The motion is downloaded after the page, later on a busy computer: it is ready when the index marks a project */
async function openGallery(page: Page, address = '/') {
  await page.goto(address);
  await expect(page.locator('[data-chapter-button][aria-current=true]')).toHaveCount(1, { timeout: 15_000 });
}

function getChapterOffset(page: Page, slug: string) {
  return page.locator(`#${slug}`).evaluate((chapter) => Math.abs(Math.round(chapter.getBoundingClientRect().left)));
}

test('the ten featured projects tell what they are and lead to their page, demo and code', async ({ page }) => {
  await page.goto('/');
  const chapters = page.locator('#proyectos ol > li');

  await expect(chapters).toHaveCount(10);
  for (const chapter of await chapters.all()) {
    const slug = await chapter.getAttribute('id');
    const links = chapter.getByRole('link');

    await expect(links.first()).toHaveAttribute('href', `/proyectos/${slug}`);
    await expect(chapter.getByText('Para quién:')).toHaveCount(1);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  }

  for (const slug of clientSlugs) {
    await expect(page.locator(`#${slug}`).getByRole('link', { name: 'Ver en GitHub' })).toHaveCount(0);
    await expect(page.locator(`#${slug}`).getByRole('link', { name: 'Ver demo' })).toHaveCount(1);
  }
});

test('the language switch keeps the section of the projects', async ({ page }) => {
  await page.goto('/');
  await page.locator('#proyectos').evaluate((track) => track.scrollIntoView({ behavior: 'instant' }));
  await page.getByRole('link', { name: 'English' }).click();

  await expect(page).toHaveURL('/en#proyectos');
});

test.describe('sideways, on desktop', () => {
  test.skip(({ isMobile }) => isMobile, 'phones have stacked chapters');

  test('the index jumps to a project and marks it', async ({ page }) => {
    await openGallery(page);
    await page.locator('#proyectos').evaluate((track) => track.scrollIntoView({ behavior: 'instant' }));
    const mezaButton = page.getByRole('button', { name: 'Meza' });

    await mezaButton.click();
    await expect.poll(() => getChapterOffset(page, 'meza')).toBeLessThan(2);
    await expect(mezaButton).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('#meza img').first()).toHaveJSProperty('complete', true);
  });

  test('the keyboard brings every focused button into the window', async ({ page }) => {
    await openGallery(page);
    await page.locator('#carledger a').first().focus();

    for (const slug of ['carledger', 'askai', 'prepwise', 'asdeoccidente']) {
      const links = await page.locator(`#${slug} a`).count();

      for (let index = 0; index < links; index += 1) {
        const link = page.locator(`#${slug} a`).nth(index);

        await expect(link).toBeFocused();
        await expect.poll(() => getChapterOffset(page, slug)).toBeLessThan(2);
        await expect(link).toBeInViewport({ ratio: 1 });
        await page.keyboard.press('Tab');
      }
    }
  });

  test('an address with a project opens the gallery there', async ({ page }) => {
    await openGallery(page, '/#order-flow');

    await expect.poll(() => getChapterOffset(page, 'order-flow')).toBeLessThan(2);
    await expect(page.getByRole('button', { name: 'Order Flow' })).toHaveAttribute('aria-current', 'true');
  });

  test('the first and the last chapter fill the window at both ends of the track', async ({ page }) => {
    await openGallery(page);

    for (const [slug, end] of [
      ['carledger', false],
      ['unblock', true],
    ] as const) {
      await page.locator('#proyectos').evaluate((track, isEnd) => {
        const top = track.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: isEnd ? top + track.clientHeight - window.innerHeight : top, behavior: 'instant' });
      }, end);

      await expect.poll(() => getChapterOffset(page, slug)).toBeLessThan(2);
    }
  });
});

test('with reduced motion the chapters are stacked and there is no index', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  const tops = await page
    .locator('#proyectos ol > li')
    .evaluateAll((chapters) => chapters.map((chapter) => chapter.getBoundingClientRect().top));

  expect(tops).toEqual(tops.toSorted((first, second) => first - second));
  expect(new Set(tops).size).toBe(10);
  await expect(page.getByRole('button', { name: 'Meza' })).toBeHidden();
});
