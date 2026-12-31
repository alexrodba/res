import { expect, test } from './fixtures';

test('the home page opens with the name of the band as its main heading', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('No som RES!');
  await expect(page).toHaveTitle('No som RES! — Punk Rock Barcelona');
});

// Which posts are on the home page changes with every piece of news, and some
// cards link to Spotify. So this follows the first card that opens a post here.
test('a news card on the home page opens the post with the title of the card', async ({ page }) => {
  await page.goto('/');
  const card = page.getByRole('article').filter({ has: page.locator('a[href^="/posts/"]') }).first();
  const title = await card.getByRole('heading').innerText();

  await card.getByRole('link').click();

  await expect(page).toHaveURL(/\/posts\/[a-z0-9-]+\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
});

test('the home page links to all the news', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Totes les notícies →' }).click();

  await expect(page).toHaveURL('/posts/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Notícies');
});

test('the concerts button of the home page opens the concerts page', async ({ page }) => {
  await page.goto('/');

  await page.locator('#hero').getByRole('link', { name: 'Concerts' }).click();

  await expect(page).toHaveURL('/concerts/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Concerts');
});

test('the home page gives the email address of the band', async ({ page }) => {
  await page.goto('/');

  const email = page.getByRole('link', { name: 'hola@nosomres.cat' });

  await expect(email).toHaveAttribute('href', 'mailto:hola@nosomres.cat');
});
