import type { Locator, Page } from '@playwright/test';
import { expect, test } from './fixtures';

// Every test here reads the history. What is booked ahead changes whenever the
// band announces a date, so no test says anything about upcoming concerts.

/** The row of the history for one gig. The band can play a venue more than once, so the date is part of it. */
function pastGig(page: Page, day: string, monthAndYear: string, place: string): Locator {
  return page.locator('details')
    .filter({ has: page.getByText(day, { exact: true }) })
    .filter({ has: page.getByText(monthAndYear, { exact: true }) })
    .filter({ has: page.getByText(place, { exact: true }) });
}

test('the concerts page opens with its heading', async ({ page }) => {
  const response = await page.goto('/concerts/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Concerts');
});

test('the history lists the Bar Ceferino concert of 11 November 2022', async ({ page }) => {
  await page.goto('/concerts/');

  const concert = pastGig(page, '11', 'Nov 2022', 'Bar Ceferino');

  await expect(concert).toHaveCount(1);
  await expect(concert.locator('.c-loc')).toHaveText('amb Rostoll');
});

test('the history shows a later concert above an earlier one', async ({ page }) => {
  await page.goto('/concerts/');
  const dates = await page.locator('details .c-mon').allTextContents();
  const places = await page.locator('details .c-venue').allTextContents();

  const gigs = dates.map((date, row) => `${date}, ${places[row]}`);

  expect(gigs).toContain('Nov 2022, Bar Ceferino');
  expect(gigs.indexOf('Nov 2022, Bar Ceferino')).toBeLessThan(gigs.indexOf('Jul 2022, Rancho skatepark'));
  expect(gigs.indexOf('Jul 2022, Rancho skatepark')).toBeLessThan(gigs.indexOf('Feb 2022, Oasis'));
  expect(gigs.indexOf('Feb 2022, Oasis')).toBeLessThan(gigs.indexOf('Jun 2021, Santa Maria de Palautordera'));
});

test('the setlist of a concert stays folded until the concert is opened', async ({ page }) => {
  await page.goto('/concerts/');

  const concert = pastGig(page, '11', 'Nov 2022', 'Bar Ceferino');

  await expect(concert.getByRole('listitem').first()).toBeHidden();
});

test('opening a concert with the keyboard shows its setlist in order', async ({ page }) => {
  await page.goto('/concerts/');
  const concert = pastGig(page, '11', 'Nov 2022', 'Bar Ceferino');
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
  const concert = pastGig(page, '11', 'Nov 2022', 'Bar Ceferino');
  await concert.locator('summary').click();

  await concert.getByRole('link', { name: 'Mor ebri', exact: true }).click();

  await expect(page).toHaveURL('/lyrics/mor-ebri/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mor ebri');
});

test('a cover in a setlist has no link', async ({ page }) => {
  await page.goto('/concerts/');
  const concert = pastGig(page, '11', 'Nov 2022', 'Bar Ceferino');
  await concert.locator('summary').click();

  const cover = concert.getByRole('listitem').filter({ hasText: 'R.A.M.O.N.E.S (Motörhead)' });

  await expect(cover).toBeVisible();
  await expect(cover.getByRole('link')).toHaveCount(0);
});

test('the first concert of the band is marked as such', async ({ page }) => {
  await page.goto('/concerts/');

  const concert = pastGig(page, '19', 'Jun 2021', 'Santa Maria de Palautordera');

  await expect(concert.locator('.past-note')).toHaveText('Primer concert');
});
