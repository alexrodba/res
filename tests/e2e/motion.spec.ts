import { expect, test } from './fixtures';

test('the ticker of the home page moves', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });

  await page.goto('/');

  await expect(page.locator('.ticker-track')).toHaveCSS('animation-name', 'ticker');
});

test('the ticker stands still for a visitor who asks for reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });

  await page.goto('/');

  await expect(page.locator('.ticker-track')).toHaveCSS('animation-name', 'none');
});
