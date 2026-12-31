import { expect, test } from './fixtures';

test('the lyrics page opens with its heading and both albums', async ({ page }) => {
  const response = await page.goto('/lyrics/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lletres');
  await expect(page.getByRole('heading', { level: 2 })).toHaveText(['Les teves merdes', 'Sou tots uns fills de puta']);
});

test('the lyrics page lists the songs of «Les teves merdes» in album order', async ({ page }) => {
  await page.goto('/lyrics/');

  const songs = page.locator('.lyrics-grid').first().locator('.lyric-title');

  await expect(songs).toHaveText([
    'No ens cal nom',
    'Kebab de proximitat',
    'El que tu vulguis',
    'President',
    'Absurda generació',
    'Perboc',
    'Horitzó',
    'Les teves merdes',
  ]);
});

test('Enter opens a song', async ({ page }) => {
  await page.goto('/lyrics/');
  const song = page.locator('details').filter({ hasText: 'Perboc' });
  await song.locator('summary').focus();

  await page.keyboard.press('Enter');

  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeVisible();
});

test('Enter closes an open song', async ({ page }) => {
  await page.goto('/lyrics/');
  const song = page.locator('details').filter({ hasText: 'Perboc' });
  await song.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeVisible();

  await page.keyboard.press('Enter');

  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeHidden();
});

test('Space opens a song', async ({ page }) => {
  await page.goto('/lyrics/');
  const song = page.locator('details').filter({ hasText: 'Perboc' });
  await song.locator('summary').focus();

  await page.keyboard.press('Space');

  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeVisible();
});

test('Space closes an open song', async ({ page }) => {
  await page.goto('/lyrics/');
  const song = page.locator('details').filter({ hasText: 'Perboc' });
  await song.locator('summary').focus();
  await page.keyboard.press('Space');
  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeVisible();

  await page.keyboard.press('Space');

  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeHidden();
});

test('an open song links to its own page', async ({ page }) => {
  await page.goto('/lyrics/');
  const song = page.locator('details').filter({ hasText: 'Perboc' });
  await song.locator('summary').click();

  await song.getByRole('link', { name: 'Veure lletra completa →' }).click();

  await expect(page).toHaveURL('/lyrics/perboc/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Perboc');
});
