import { expect, test, type Page } from '@playwright/test';

const pages = ['/', '/en', '/proyectos/carledger', '/en/projects/asdeoccidente'];

async function getOverflow(page: Page): Promise<number> {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

/** 320 px is also a 1280 px window at 400 % zoom (WCAG 1.4.10). */
test('no page moves sideways, from 320 to 1920 px', async ({ page }, { project }) => {
  test.skip(project.name === 'phone', 'It sets its own widths');

  for (const path of pages) {
    await page.goto(path);

    for (const width of [320, 360, 390, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await getOverflow(page), `${path} at ${width} px`).toBe(0);
    }
  }
});

test('on a phone, the bar at the bottom never covers what has the focus', async ({ page }, { project }) => {
  test.skip(project.name === 'desktop', 'There the bar is at the side');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const technologies = page.locator('#tecnologias fieldset button');
  const bar = await page.getByRole('navigation').first().boundingBox();

  await technologies.first().focus();

  for (let index = 1; index < (await technologies.count()); index += 1) {
    await page.keyboard.press('Tab');
    const focused = await page.locator(':focus').boundingBox();

    expect((focused?.y ?? 0) + (focused?.height ?? 0), `technology ${index}`).toBeLessThanOrEqual((bar?.y ?? 0) + 1);
  }
});
