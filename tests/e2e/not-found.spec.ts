import { expect, test } from './fixtures';

test('an address that does not exist answers 404 with the not found page', async ({ page }) => {
  const response = await page.goto('/aquesta-pagina-no-existeix/');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Pàgina no trobada');
});

test('the not found page offers a way home', async ({ page }) => {
  await page.goto('/aquesta-pagina-no-existeix/');

  await page.getByRole('link', { name: "Tornar a l'inici" }).click();

  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('No som RES!');
});

test('the not found page stays out of search results', async ({ page }) => {
  await page.goto('/aquesta-pagina-no-existeix/');

  const robots = page.locator('meta[name="robots"]');

  await expect(robots).toHaveAttribute('content', 'noindex, follow');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
});
