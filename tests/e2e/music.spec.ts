import { expect, test } from './fixtures';

test('the music page opens with its heading', async ({ page }) => {
  const response = await page.goto('/music/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Música');
});

test('the music page shows both albums with a described cover', async ({ page }) => {
  await page.goto('/music/');

  const albumTitles = page.getByRole('heading', { level: 2 });

  await expect(albumTitles).toHaveText(['Les teves merdes', 'Sou tots uns fills de puta']);
  await expect(page.getByRole('img', { name: 'Portada de «Les teves merdes» de No som RES!' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Portada de «Sou tots uns fills de puta» de No som RES!' })).toBeVisible();
});

test('«Les teves merdes» links to its album on Spotify in a new tab', async ({ page }) => {
  await page.goto('/music/');
  const album = page.locator('.album-info').filter({ hasText: 'Les teves merdes' });

  const spotify = album.getByRole('link', { name: 'Spotify' });

  await expect(spotify).toHaveAttribute('href', 'https://open.spotify.com/album/6fEkUKfEgqIdEo3IIYck5m');
  await expect(spotify).toHaveAttribute('target', '_blank');
  await expect(spotify).toHaveAttribute('rel', 'noopener');
});

test('«Sou tots uns fills de puta» links to its album on Spotify in a new tab', async ({ page }) => {
  await page.goto('/music/');
  const album = page.locator('.album-info').filter({ hasText: 'Sou tots uns fills de puta' });

  const spotify = album.getByRole('link', { name: 'Spotify' });

  await expect(spotify).toHaveAttribute('href', 'https://open.spotify.com/album/6FgksiDsON5MeHsmLWSB5D');
  await expect(spotify).toHaveAttribute('target', '_blank');
  await expect(spotify).toHaveAttribute('rel', 'noopener');
});

test('each album links to Bandcamp in a new tab', async ({ page }) => {
  await page.goto('/music/');

  const bandcamp = page.locator('.album-info').getByRole('link', { name: 'Bandcamp' });

  await expect(bandcamp).toHaveCount(2);
  await expect(bandcamp.first()).toHaveAttribute('href', 'https://resbcn.bandcamp.com');
  await expect(bandcamp.first()).toHaveAttribute('rel', 'noopener');
});
