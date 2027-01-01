import { readdirSync, readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

type Technology = { id: string; name: string | { es: string } };

const technologies: Technology[] = JSON.parse(readFileSync('content/stack.json', 'utf8'));
const projects = readdirSync('content/projects').map((slug) => {
  const { stack }: { stack: string[] } = JSON.parse(readFileSync(`content/projects/${slug}/project.json`, 'utf8'));

  return { slug, stack };
});

function getFilter(page: Page) {
  return page.getByRole('group', { name: 'Filtrar por tecnología' });
}

function getVisibleSlugs(page: Page) {
  return page
    .locator('#tecnologias [data-project]')
    .evaluateAll((cards) =>
      cards.filter((card) => card.checkVisibility()).map((card) => card.getAttribute('data-project')),
    );
}

test('every technology shows exactly the projects that use it, and its count matches', async ({ page }) => {
  // One click for each of the technologies
  test.slow();

  // Without motion each change is immediate
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  const filter = getFilter(page);

  await expect(filter.getByRole('button')).toHaveCount(technologies.length + 1);
  for (const { id, name } of technologies) {
    const label = typeof name === 'string' ? name : name.es;
    const expectedSlugs = projects.filter(({ stack }) => stack.includes(id)).map(({ slug }) => slug);
    const button = filter.getByRole('button', { name: `${label} ${expectedSlugs.length}`, exact: true });

    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(filter.locator('[aria-pressed=true]')).toHaveCount(1);
    expect((await getVisibleSlugs(page)).toSorted(), id).toEqual(expectedSlugs.toSorted());
    await expect(page.getByRole('status')).toHaveText(
      `${expectedSlugs.length} ${expectedSlugs.length === 1 ? 'proyecto' : 'proyectos'} con ${label}`,
    );
  }
});

test('shows 18 projects first, and the rest with a button that hands over the focus', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const showAll = page.getByRole('button', { name: 'Ver los 35 proyectos' });

  expect(await getVisibleSlugs(page)).toHaveLength(18);
  await expect(page.getByRole('status')).toHaveText('18 de 35 proyectos');

  await showAll.focus();
  await page.keyboard.press('Enter');

  await expect(showAll).toHaveCount(0);
  await expect(page.getByRole('status')).toHaveText('35 proyectos');
  await expect(page.locator('#tecnologias [data-project]').nth(18)).toBeFocused();
  await expect.poll(() => getVisibleSlugs(page)).toHaveLength(35);
});

test('the cards settle in their place after the animation, also when it is interrupted', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const filter = getFilter(page);
  const angularSlugs = projects.filter(({ stack }) => stack.includes('angular')).map(({ slug }) => slug);

  for (const name of [/^React \d/, /^Next\.js/, /^Todas/, /^Angular/]) {
    await filter.getByRole('button', { name }).click();
    await page.waitForTimeout(120);
  }

  await expect.poll(() => getVisibleSlugs(page)).toEqual(angularSlugs);
  await expect
    .poll(() =>
      page
        .locator('#tecnologias ul:has(> [data-project])')
        .evaluate(
          (list) =>
            [list, ...list.children].filter((element) =>
              /position|transform|opacity|height|width/.test(element.getAttribute('style') ?? ''),
            ).length,
        ),
    )
    .toBe(0);
});

test('the filter works with the keyboard', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const filter = getFilter(page);

  await filter.getByRole('button', { name: /^Todas/ }).focus();
  await page.keyboard.press('Tab');
  await expect(filter.getByRole('button', { name: /^React \d/ })).toBeFocused();
  await page.keyboard.press('Space');

  await expect(page.getByRole('status')).toHaveText(/con React$/);
  await expect(filter.getByRole('button', { name: /^React \d/ })).toBeFocused();
});

test('without JavaScript the 35 projects are visible and there is no filter', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/');

  await expect(page.locator('#tecnologias [data-project]').filter({ visible: true })).toHaveCount(35);
  await expect(getFilter(page)).toBeHidden();
  await context.close();
});

test('the skills tell the eight areas and what Steven is learning', async ({ page }) => {
  await page.goto('/en');
  const skills = page.locator('#habilidades');

  await expect(skills.getByRole('heading', { level: 2, name: 'What I can do' })).toHaveCount(1);
  await expect(skills.getByRole('heading', { level: 3 })).toHaveCount(9);
  await expect(skills.getByText(/^I have used it in/)).toHaveCount(8);
  await expect(skills.getByRole('heading', { level: 4 })).toHaveCount(4);
});
