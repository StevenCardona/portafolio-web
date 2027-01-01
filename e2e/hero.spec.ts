import { expect, test, type Page } from '@playwright/test';

/** Opacity as it is seen: the element's and that of everything that contains it */
function getVisibleOpacity(page: Page, selector: string) {
  return page.locator(selector).evaluate((element) => {
    let opacity = 1;

    for (let current: Element | null = element; current; current = current.parentElement) {
      opacity *= Number(getComputedStyle(current).opacity);
    }

    return opacity;
  });
}

/** The motion is downloaded after the page: the camera has taken over when the scene has its own transform */
async function openHome(page: Page) {
  await page.goto('/');
  await expect(page.locator('[data-studio-stage]')).toHaveAttribute('style', /transform/);
}

test.describe('hero', () => {
  test('the first text reads complete before 600 px of scroll', async ({ page }) => {
    await openHome(page);
    await page.evaluate(() => window.scrollTo({ top: 590, behavior: 'instant' }));

    await expect.poll(() => getVisibleOpacity(page, '[data-hero-caption=about]')).toBeGreaterThan(0.95);
    await expect(page.locator('[data-hero-caption=about]')).toBeInViewport({ ratio: 1 });
  });

  test('the first view has the facts about Steven, one less on phones', async ({ page, isMobile }) => {
    await openHome(page);
    const facts = page.locator('[data-opening-intro] dt');

    await expect(facts).toHaveCount(5);
    await expect(facts.filter({ visible: true })).toHaveCount(isMobile ? 4 : 5);
    await expect(facts.first()).toBeInViewport({ ratio: 1 });
  });

  test('ends inside the monitor, with the projects filling the window', async ({ page }) => {
    await openHome(page);
    await page.locator('#inicio').evaluate((track) => {
      window.scrollTo({ top: track.clientHeight - window.innerHeight, behavior: 'instant' });
    });
    const { width, height } = page.viewportSize() ?? { width: 0, height: 0 };

    await expect
      .poll(async () => Math.round((await page.locator('[data-showcase]').boundingBox())?.width ?? 0))
      .toBeGreaterThanOrEqual(width - 1);
    const showcase = await page.locator('[data-showcase]').boundingBox();
    expect(showcase?.height).toBeGreaterThanOrEqual(height - 1);
    expect(await getVisibleOpacity(page, '[data-showcase]')).toBeGreaterThan(0.95);
  });

  test('with reduced motion the scene is still and the three texts are below it', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    const scene = await page.locator('[data-studio-view]').boundingBox();

    for (const stop of ['about', 'ai', 'team']) {
      const caption = page.locator(`[data-hero-caption=${stop}]`);

      expect(await getVisibleOpacity(page, `[data-hero-caption=${stop}]`)).toBe(1);
      expect((await caption.boundingBox())?.y).toBeGreaterThanOrEqual((scene?.y ?? 0) + (scene?.height ?? 0));
    }

    await expect(page.locator('#inicio section')).toHaveCSS('position', 'static');
    await expect(page.locator('[data-studio-stage]')).not.toHaveAttribute('style', /transform/);
  });

  test('without JavaScript everything can be read', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Con clientes y equipos' })).toBeVisible();
    await expect(page.locator('#inicio section')).toHaveCSS('position', 'static');
    await context.close();
  });

  test('the focus is never hidden behind the hero', async ({ page }) => {
    await openHome(page);

    for (let step = 1; step <= 16; step += 1) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(150);
      const isCovered = await page.evaluate(() => {
        const focused = document.activeElement;

        if (!focused || focused === document.body) {
          return false;
        }

        const { x, y, width, height } = focused.getBoundingClientRect();
        const top = document.elementFromPoint(x + width / 2, y + height / 2);

        return !top || !(focused.contains(top) || top.contains(focused));
      });

      expect(isCovered, `after ${step} tabs`).toBe(false);
    }
  });

  test('the CV menu offers both PDFs and closes with Escape', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    // While the button slides in, Playwright would scroll the page to reach it, and that moves the camera
    await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished)));
    const menuButton = page.getByText('Descargar CV');
    const spanishCv = page.getByRole('link', { name: /En español/ });

    await menuButton.click();
    await expect(spanishCv).toHaveAttribute('href', '/documents/cv/steven-cardona-es.pdf');
    await expect(spanishCv).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('link', { name: /En inglés/ })).toHaveAttribute('download', '');

    await page.keyboard.press('Escape');
    await expect(spanishCv).toBeHidden();
  });

  test('stopping the motion, and leaving and coming back, keep one camera', async ({ page }) => {
    await openHome(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('[data-studio-stage]')).not.toHaveAttribute('style', /transform/);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(page.locator('[data-studio-stage]')).toHaveAttribute('style', /transform/);

    await page.goto('/no-existe');
    await page.goBack();

    await expect(page.locator('[data-studio-stage]')).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1, name: 'Steven Cardona' })).toBeVisible();
  });
});
