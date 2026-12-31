import { expect, test } from './fixtures';

test('a song page opens with the title of the song', async ({ page }) => {
  const response = await page.goto('/lyrics/perboc/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Perboc');
  await expect(page).toHaveTitle('Perboc — No som RES!');
});

test('a song page shows the words of the song', async ({ page }) => {
  await page.goto('/lyrics/perboc/');

  const words = page.locator('.lyric-content');

  await expect(words).toContainText('Assegut, perdut, fotut, begut,');
  await expect(words).toContainText('en aquest banc.');
});

test('a song page credits the album, the year, the writers and the mixer', async ({ page }) => {
  await page.goto('/lyrics/perboc/');

  const credits = page.locator('.lyric-footer span');

  await expect(credits).toHaveText([
    'Les teves merdes · 2023',
    'Enric, Aimar i Àlex',
    'Mescla: Àlex Martínez',
  ]);
});

test('the breadcrumb of a song page goes back to the lyrics', async ({ page }) => {
  await page.goto('/lyrics/perboc/');
  const breadcrumb = page.getByRole('navigation', { name: "Fil d'Ariadna" });

  await breadcrumb.getByRole('link', { name: 'Lletres' }).click();

  await expect(page).toHaveURL('/lyrics/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lletres');
});
