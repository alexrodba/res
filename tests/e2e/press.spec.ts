import { expect, test } from './fixtures';

test('the press page opens with its heading', async ({ page }) => {
  const response = await page.goto('/premsa/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Premsa');
});

test('the featured item links to the programme on 3Cat in a new tab', async ({ page }) => {
  await page.goto('/premsa/');
  const featured = page.getByRole('article').filter({ hasText: '«Kebab de proximitat» sona a la televisió pública catalana.' });

  const link = featured.getByRole('link', { name: 'Veure a 3Cat →' });

  await expect(featured).toContainText('TV3 · Joc de cartes');
  await expect(featured.getByRole('img', { name: 'Logotip de TV3 · Joc de cartes' })).toBeVisible();
  await expect(link).toHaveAttribute('href', 'https://www.3cat.cat/3cat/t8xc2-el-millor-restaurant-de-km0-de-les-muntanyes-de-prades/video/6294443/');
  await expect(link).toHaveAttribute('rel', 'noopener');
});

test('the El 9 Nou review shows its clipping and links to the article and to the full page', async ({ page }) => {
  await page.goto('/premsa/');
  const review = page.getByRole('article').filter({ has: page.locator('a[href="https://mes9.cat/novetats-discografiques-35/"]') });

  const clipping = review.getByRole('img', { name: 'Retall de premsa de El 9 Nou · El 9 Magazín: El punk no ha mort. Almenys a casa nostra.' });

  await expect(clipping).toBeVisible();
  await expect(review.getByRole('link', { name: 'Llegir online →' })).toHaveAttribute('href', 'https://mes9.cat/novetats-discografiques-35/');
  await expect(review.getByRole('link', { name: 'Llegir online →' })).toHaveAttribute('rel', 'noopener');
  await expect(review.getByRole('link', { name: 'Veure pàgina sencera →' })).toHaveAttribute('href', '/img/premsa/el9nou-2023-09-08-full.jpg');
  await expect(review.getByRole('link', { name: 'Veure el retall complet de El 9 Nou · El 9 Magazín' })).toHaveAttribute('href', '/img/premsa/el9nou-2023-09-08-full.jpg');
});

test('the link to the album file on Enderrock opens in a new tab', async ({ page }) => {
  await page.goto('/premsa/');

  const entry = page.locator('a[href="https://www.enderrock.cat/disc/10058/teves-merdes"]');

  await expect(entry).toContainText('Segon llarga durada de la banda de punk de Barcelona.');
  await expect(entry).toContainText('Enderrock');
  await expect(entry).toHaveAttribute('target', '_blank');
  await expect(entry).toHaveAttribute('rel', 'noopener');
});
