import { expect, test } from './fixtures';

test('the about page opens with its heading', async ({ page }) => {
  const response = await page.goto('/about/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Tres tios. A Barcelona. Tal vegada no els mateixos del principi.');
  await expect(page).toHaveTitle('Qui som — No som RES!');
});

test('the about page names the members and what they play', async ({ page }) => {
  await page.goto('/about/');

  const singer = page.locator('.member').filter({ has: page.getByText('Àlex', { exact: true }) });
  const drummer = page.locator('.member').filter({ has: page.getByText('Pau', { exact: true }) });

  await expect(singer.locator('.member-role')).toHaveText('Veu · Baix');
  await expect(drummer.locator('.member-role')).toHaveText('Bateria');
});

test('the about page links to Instagram in a new tab', async ({ page }) => {
  await page.goto('/about/');

  const instagram = page.getByRole('link', { name: 'Instagram @res_punk' });

  await expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/res_punk/');
  await expect(instagram).toHaveAttribute('rel', 'noopener');
});

test('the about page gives the email address of the band', async ({ page }) => {
  await page.goto('/about/');

  const email = page.getByRole('link', { name: 'hola@nosomres.cat' });

  await expect(email).toHaveAttribute('href', 'mailto:hola@nosomres.cat');
});
