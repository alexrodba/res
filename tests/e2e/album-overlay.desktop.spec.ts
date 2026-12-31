import { expect, test } from './fixtures';

// The overlay with an album's links appears on hover. Its links are also Tab
// stops, so it must appear for them as well, or focus lands on something unseen.

test('the overlay of an album is transparent until it is used', async ({ page }) => {
  await page.goto('/music/');

  const overlay = page.locator('.album-hover').first();

  await expect(overlay.locator('.album-meta')).toHaveCSS('opacity', '0');
});

test('keyboard focus on the Spotify link of an overlay makes the overlay visible', async ({ page }) => {
  await page.goto('/music/');
  const overlay = page.locator('.album-hover').first();
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Qui som' }).focus();

  await page.keyboard.press('Tab');

  await expect(overlay.getByRole('link', { name: 'Spotify' })).toBeFocused();
  await expect(overlay.locator('.album-meta')).toHaveCSS('opacity', '1');
  await expect(overlay).toHaveCSS('background-color', 'rgba(10, 10, 9, 0.8)');
});
