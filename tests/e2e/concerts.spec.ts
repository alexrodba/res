import { expect, test } from './fixtures';

// Every test here reads the history. What is booked ahead changes whenever the
// band announces a date, so no test says anything about upcoming concerts.

test('the concerts page opens with its heading', async ({ page }) => {
  const response = await page.goto('/concerts/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Concerts');
});

test('the history lists the Bar Ceferino concert of 11 November 2022', async ({ page }) => {
  await page.goto('/concerts/');

  const concert = page.locator('details').filter({ hasText: 'Bar Ceferino' });

  await expect(concert.locator('.c-day')).toHaveText('11');
  await expect(concert.locator('.c-mon')).toHaveText('Nov 2022');
  await expect(concert.locator('.c-loc')).toHaveText('amb Rostoll');
});

test('the history starts with the most recent concert of these two', async ({ page }) => {
  await page.goto('/concerts/');

  const venues = await page.locator('details .c-venue').allTextContents();

  expect(venues.indexOf('Bar Ceferino')).toBeGreaterThan(-1);
  expect(venues.indexOf('Bar Ceferino')).toBeLessThan(venues.indexOf('Rancho skatepark'));
});

test('the setlist of a concert stays folded until the concert is opened', async ({ page }) => {
  await page.goto('/concerts/');

  const concert = page.locator('details').filter({ hasText: 'Bar Ceferino' });

  await expect(concert.getByRole('listitem').first()).toBeHidden();
});

test('opening a concert with the keyboard shows its setlist in order', async ({ page }) => {
  await page.goto('/concerts/');
  const concert = page.locator('details').filter({ hasText: 'Bar Ceferino' });
  await concert.locator('summary').focus();

  await page.keyboard.press('Enter');

  await expect(concert.getByRole('listitem').first()).toBeVisible();
  await expect(concert.getByRole('listitem')).toHaveText([
    'Els nois del forat negre',
    'Mor ebri',
    'Adolf Hipster',
    'Onanisme',
    'Quan fumàvem herba',
    'Violent sharks',
    'Malmès',
    'Polla vella',
    'President',
    'Kebab de proximitat',
    'No ens cal nom',
    'Les teves merdes',
    'No puc més',
    'Moderns de merda',
    'R.A.M.O.N.E.S (Motörhead)',
  ]);
});

test('a song of a setlist links to its lyrics', async ({ page }) => {
  await page.goto('/concerts/');
  const concert = page.locator('details').filter({ hasText: 'Bar Ceferino' });
  await concert.locator('summary').click();

  await concert.getByRole('link', { name: 'Mor ebri' }).click();

  await expect(page).toHaveURL('/lyrics/mor-ebri/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mor ebri');
});

test('a cover in a setlist has no link', async ({ page }) => {
  await page.goto('/concerts/');
  const concert = page.locator('details').filter({ hasText: 'Bar Ceferino' });
  await concert.locator('summary').click();

  const cover = concert.getByRole('listitem').filter({ hasText: 'R.A.M.O.N.E.S (Motörhead)' });

  await expect(cover).toBeVisible();
  await expect(cover.getByRole('link')).toHaveCount(0);
});

test('the first concert of the band is marked as such', async ({ page }) => {
  await page.goto('/concerts/');

  const concert = page.locator('details').filter({ hasText: 'Santa Maria de Palautordera' });

  await expect(concert.locator('.c-mon')).toHaveText('Jun 2021');
  await expect(concert.locator('.past-note')).toHaveText('Primer concert');
});
