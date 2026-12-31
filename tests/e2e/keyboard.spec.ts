import { expect, test } from './fixtures';

test('the skip link is the first stop of the Tab key', async ({ page }) => {
  await page.goto('/music/');

  await page.keyboard.press('Tab');

  await expect(page.getByRole('link', { name: 'Salta al contingut' })).toBeFocused();
  await expect(page.getByRole('link', { name: 'Salta al contingut' })).toBeInViewport();
});

test('the skip link moves focus to the main content', async ({ page }) => {
  await page.goto('/music/');
  await page.keyboard.press('Tab');

  await page.keyboard.press('Enter');

  await expect(page.getByRole('main')).toBeFocused();
});
