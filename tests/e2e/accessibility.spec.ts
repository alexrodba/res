import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './fixtures';

// WCAG 2.1, levels A and AA.
const rules = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

const pages = [
  { name: 'home page', path: '/' },
  { name: 'news page', path: '/posts/' },
  { name: 'post', path: '/posts/refundacio/' },
  { name: 'concerts page', path: '/concerts/' },
  { name: 'music page', path: '/music/' },
  { name: 'lyrics page', path: '/lyrics/' },
  { name: 'song page', path: '/lyrics/perboc/' },
  { name: 'press page', path: '/premsa/' },
  { name: 'about page', path: '/about/' },
  { name: 'not found page', path: '/aquesta-pagina-no-existeix/' },
];

for (const { name, path } of pages) {
  test(`the ${name} has no accessibility violations`, async ({ page }) => {
    await page.goto(path);

    const results = await new AxeBuilder({ page }).withTags(rules).analyze();

    expect(results.violations).toEqual([]);
  });
}

test('the lyrics page has no accessibility violations with a song open', async ({ page }) => {
  await page.goto('/lyrics/');
  await page.locator('details').filter({ has: page.getByText('Perboc', { exact: true }) }).locator('summary').click();

  const results = await new AxeBuilder({ page }).withTags(rules).analyze();

  expect(results.violations).toEqual([]);
});

test('the concerts page has no accessibility violations with a setlist open', async ({ page }) => {
  await page.goto('/concerts/');
  const concert = page.locator('details')
    .filter({ has: page.getByText('11', { exact: true }) })
    .filter({ has: page.getByText('Nov 2022', { exact: true }) })
    .filter({ has: page.getByText('Bar Ceferino', { exact: true }) });
  await concert.locator('summary').click();

  const results = await new AxeBuilder({ page }).withTags(rules).analyze();

  expect(results.violations).toEqual([]);
});
