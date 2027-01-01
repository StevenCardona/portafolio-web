import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const unknownPages = [
  { path: '/no-existe', lang: 'es', title: 'Esta página no existe', goHome: 'Ir al inicio', home: '/' },
  { path: '/en/not/here', lang: 'en', title: "This page doesn't exist", goHome: 'Go to the home page', home: '/en' },
];

for (const { path, lang, title, goHome, home } of unknownPages) {
  test(`${path} shows the 404 page in ${lang}`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle(`${title} · Steven Cardona`);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);

    await page.getByRole('link', { name: goHome }).click();
    await expect(page).toHaveURL(home);
  });
}
