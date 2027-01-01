import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const languages = [
  {
    path: '/',
    lang: 'es',
    role: 'Ingeniero de Software Full-Stack',
    other: { name: 'English', path: '/en', flag: 'us' },
  },
  { path: '/en', lang: 'en', role: 'Full-Stack Software Engineer', other: { name: 'Español', path: '/', flag: 'co' } },
];

for (const { path, lang, role, other } of languages) {
  test.describe(`home in ${lang}`, () => {
    test('shows its language, without errors in the console', async ({ page }) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error' || message.type() === 'warning') {
          problems.push(message.text());
        }
      });
      page.on('pageerror', (error) => problems.push(error.message));

      await page.goto(path, { waitUntil: 'networkidle' });

      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.getByRole('heading', { level: 1, name: 'Steven Cardona' })).toBeVisible();
      await expect(page.locator('#inicio').getByText(role, { exact: true })).toBeVisible();
      expect(problems).toEqual([]);
    });

    test('has a canonical address and its alternates', async ({ page }) => {
      await page.goto(path);

      await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
        'href',
        new RegExp(`:3004${path === '/' ? '/?' : path}$`),
      );
      await expect(page.locator('link[rel=alternate][hreflang=es]')).toHaveCount(1);
      await expect(page.locator('link[rel=alternate][hreflang=en]')).toHaveAttribute('href', /\/en$/);
      await expect(page.locator('link[rel=alternate][hreflang=x-default]')).toHaveCount(1);
    });

    test('switches to the other language at the same section', async ({ page }) => {
      await page.goto(path);
      const languageSwitch = page.getByRole('link', { name: other.name });
      await expect(languageSwitch.locator('img')).toHaveAttribute('src', `/flags/${other.flag}.svg`);

      await page.locator('#contacto').evaluate((section) => section.scrollIntoView());
      await languageSwitch.click();

      await expect(page).toHaveURL(`${other.path}#contacto`);
      await expect(page.locator('html')).not.toHaveAttribute('lang', lang);
      await expect(page.locator('#contacto')).toBeInViewport();
    });

    test('has no accessibility problems', async ({ page }) => {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).analyze();

      expect(violations).toEqual([]);
    });
  });
}

test('the side bar leads to the approved addresses', async ({ page }) => {
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Principal' }).getByRole('link');

  await expect(links).toHaveText(['Proyectos', 'Contacto', 'GitHub', 'LinkedIn', 'WhatsApp', 'Correo', 'English']);
  const addresses = await links.evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href')));
  expect(addresses).toEqual([
    '/#proyectos',
    '/#contacto',
    'https://github.com/StevenCardona',
    'https://www.linkedin.com/in/stevencardona/',
    expect.stringMatching(/^https:\/\/wa\.me\/573118489480\?text=Hola%20Steven/),
    'mailto:stevencardona.2021@gmail.com',
    '/en',
  ]);
});

test('the side bar is on the right on desktop and at the bottom on phones', async ({ page, isMobile }) => {
  await page.goto('/');
  const bar = await page.getByRole('navigation', { name: 'Principal' }).boundingBox();
  const { width, height } = page.viewportSize() ?? { width: 0, height: 0 };

  if (isMobile) {
    expect(bar?.width).toBe(width);
    expect((bar?.y ?? 0) + (bar?.height ?? 0)).toBe(height);
  } else {
    expect(bar?.x).toBeGreaterThan(width - 100);
  }
});

test('no width makes the page overflow', async ({ page }) => {
  for (const width of [360, 768, 860, 861, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const contentWidth = await page.evaluate(() => document.documentElement.scrollWidth);

    expect(contentWidth, `at ${width} px`).toBeLessThanOrEqual(width);
  }
});

test('the first Tab reaches the skip link, and it moves the focus to the content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Saltar al contenido' });

  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('the whole home is visible with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  for (const heading of await page.getByRole('heading').all()) {
    await expect(heading).toBeVisible();
  }
});
