import { expect, test } from './fixtures';

test('the menu is closed when a page opens', async ({ page }) => {
  await page.goto('/');

  const button = page.getByRole('button', { name: 'Obrir menú' });

  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Música' })).toBeHidden();
});

test('the menu opens from the keyboard', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Obrir menú' }).focus();

  await page.keyboard.press('Enter');

  const menu = page.getByRole('navigation', { name: 'Principal' });
  await expect(page.getByRole('button', { name: 'Tancar menú' })).toHaveAttribute('aria-expanded', 'true');
  await expect(menu.getByRole('listitem')).toHaveText(['Notícies', 'Concerts', 'Música', 'Lletres', 'Premsa', 'Qui som']);
  await expect(menu.getByRole('link', { name: 'Qui som' })).toBeVisible();
});

test('a link of the menu opens its page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Obrir menú' }).click();

  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Música' }).click();

  await expect(page).toHaveURL('/music/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Música');
});

test('the menu marks the page that is open', async ({ page }) => {
  await page.goto('/music/');
  await page.getByRole('button', { name: 'Obrir menú' }).click();

  const menu = page.getByRole('navigation', { name: 'Principal' });

  await expect(menu.getByRole('link', { name: 'Música' })).toHaveAttribute('aria-current', 'page');
  await expect(menu.getByRole('link', { name: 'Lletres' })).not.toHaveAttribute('aria-current');
});

test('the button closes the open menu', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Obrir menú' }).click();

  await page.getByRole('button', { name: 'Tancar menú' }).click();

  await expect(page.getByRole('button', { name: 'Obrir menú' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Música' })).toBeHidden();
});

test('Escape closes the menu and returns focus to its button', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Obrir menú' }).click();
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Concerts' }).focus();

  await page.keyboard.press('Escape');

  await expect(page.getByRole('button', { name: 'Obrir menú' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('button', { name: 'Obrir menú' })).toBeFocused();
});

test('the menu closes when the keyboard moves past its last link', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Obrir menú' }).click();
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Qui som' }).focus();

  await page.keyboard.press('Tab');

  await expect(page.getByRole('button', { name: 'Obrir menú' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('link', { name: "Escolta'ns", exact: true })).toBeFocused();
});

test('a tap on the page outside the open menu leaves it open', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Obrir menú' }).tap();

  await page.getByRole('main').getByText('Tres paios en plena crisi dels 40.').tap();

  await expect(page.getByRole('button', { name: 'Tancar menú' })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Qui som' })).toBeVisible();
});
