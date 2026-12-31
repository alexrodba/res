import { expect, test } from './fixtures';

test('the lyrics page opens with its heading and the albums', async ({ page }) => {
  const response = await page.goto('/lyrics/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lletres');
  await expect(page.getByRole('heading', { level: 2, name: 'Les teves merdes', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Sou tots uns fills de puta', exact: true })).toBeVisible();
});

test('the songs of «Sou tots uns fills de puta» carry their track number', async ({ page }) => {
  await page.goto('/lyrics/');

  const firstTrack = page.locator('summary').filter({ has: page.getByText('Els nois del forat negre', { exact: true }) });
  const secondTrack = page.locator('summary').filter({ has: page.getByText('Mor ebri', { exact: true }) });
  const lastTrack = page.locator('summary').filter({ has: page.getByText('No puc més', { exact: true }) });

  await expect(firstTrack.locator('.lyric-num')).toHaveText('01');
  await expect(secondTrack.locator('.lyric-num')).toHaveText('02');
  await expect(lastTrack.locator('.lyric-num')).toHaveText('10');
});

test('Enter opens a song', async ({ page }) => {
  await page.goto('/lyrics/');
  const song = page.locator('details').filter({ has: page.getByText('Perboc', { exact: true }) });
  await song.locator('summary').focus();

  await page.keyboard.press('Enter');

  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeVisible();
});

test('Enter closes an open song', async ({ page }) => {
  await page.goto('/lyrics/');
  const song = page.locator('details').filter({ has: page.getByText('Perboc', { exact: true }) });
  await song.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeVisible();

  await page.keyboard.press('Enter');

  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeHidden();
});

test('Space opens a song', async ({ page }) => {
  await page.goto('/lyrics/');
  const song = page.locator('details').filter({ has: page.getByText('Perboc', { exact: true }) });
  await song.locator('summary').focus();

  await page.keyboard.press('Space');

  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeVisible();
});

test('Space closes an open song', async ({ page }) => {
  await page.goto('/lyrics/');
  const song = page.locator('details').filter({ has: page.getByText('Perboc', { exact: true }) });
  await song.locator('summary').focus();
  await page.keyboard.press('Space');
  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeVisible();

  await page.keyboard.press('Space');

  await expect(song.getByText('Assegut, perdut, fotut, begut,')).toBeHidden();
});

test('an open song links to its own page', async ({ page }) => {
  await page.goto('/lyrics/');
  const song = page.locator('details').filter({ has: page.getByText('Perboc', { exact: true }) });
  await song.locator('summary').click();

  await song.getByRole('link', { name: 'Veure lletra completa →' }).click();

  await expect(page).toHaveURL('/lyrics/perboc/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Perboc');
});
