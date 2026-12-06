import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * One accessibility test, three pages: the English home, the Arabic home and a
 * project page, plus the home page in the light theme. It runs on the built site in
 * CI so a contrast or label regression fails the build instead of shipping.
 *
 * The rule set is WCAG 2.1 A and AA, the level the site claims.
 */
const PAGES = ['/', '/ar', '/work/clinic'];

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

async function scan(page: import('@playwright/test').Page) {
  const results = await new AxeBuilder({ page }).withTags(tags).analyze();
  return results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    help: violation.help,
    nodes: violation.nodes.map((node) => node.target.join(' ')),
  }));
}

for (const path of PAGES) {
  test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
    await page.goto(path);
    await page.waitForSelector('main', { state: 'visible' });
    await page.waitForLoadState('networkidle');
    const violations = await scan(page);
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
  });
}

test('the home page in the light theme has no WCAG A/AA violations', async ({ page }) => {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('eh-theme', 'light');
    } catch {
      /* the site works without storage */
    }
  });
  await page.goto('/');
  await page.waitForSelector('main', { state: 'visible' });
  await page.waitForLoadState('networkidle');
  const violations = await scan(page);
  expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
});
