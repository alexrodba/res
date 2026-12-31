import { expect, test } from './fixtures';

test('the music page opens with its heading', async ({ page }) => {
  const response = await page.goto('/music/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Música');
});

test('the music page shows the albums with a described cover', async ({ page }) => {
  await page.goto('/music/');

  const secondAlbum = page.getByRole('heading', { level: 2, name: 'Les teves merdes', exact: true });
  const firstAlbum = page.getByRole('heading', { level: 2, name: 'Sou tots uns fills de puta', exact: true });

  await expect(secondAlbum).toBeVisible();
  await expect(firstAlbum).toBeVisible();
  await expect(page.getByRole('img', { name: 'Portada de «Les teves merdes» de No som RES!' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Portada de «Sou tots uns fills de puta» de No som RES!' })).toBeVisible();
});

test('«Les teves merdes» links to its album on Spotify in a new tab', async ({ page }) => {
  await page.goto('/music/');
  const album = page.locator('.album-info').filter({ has: page.getByRole('heading', { name: 'Les teves merdes', exact: true }) });

  const spotify = album.getByRole('link', { name: 'Spotify' });

  await expect(spotify).toHaveAttribute('href', 'https://open.spotify.com/album/6fEkUKfEgqIdEo3IIYck5m');
  await expect(spotify).toHaveAttribute('target', '_blank');
  await expect(spotify).toHaveAttribute('rel', 'noopener');
});

test('«Sou tots uns fills de puta» links to its album on Spotify in a new tab', async ({ page }) => {
  await page.goto('/music/');
  const album = page.locator('.album-info').filter({ has: page.getByRole('heading', { name: 'Sou tots uns fills de puta', exact: true }) });

  const spotify = album.getByRole('link', { name: 'Spotify' });

  await expect(spotify).toHaveAttribute('href', 'https://open.spotify.com/album/6FgksiDsON5MeHsmLWSB5D');
  await expect(spotify).toHaveAttribute('target', '_blank');
  await expect(spotify).toHaveAttribute('rel', 'noopener');
});

test('an album links to Bandcamp in a new tab', async ({ page }) => {
  await page.goto('/music/');
  const album = page.locator('.album-info').filter({ has: page.getByRole('heading', { name: 'Sou tots uns fills de puta', exact: true }) });

  const bandcamp = album.getByRole('link', { name: 'Bandcamp' });

  await expect(bandcamp).toHaveAttribute('href', 'https://resbcn.bandcamp.com');
  await expect(bandcamp).toHaveAttribute('target', '_blank');
  await expect(bandcamp).toHaveAttribute('rel', 'noopener');
});
