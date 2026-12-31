import { expect, test } from './fixtures';

test('the news page opens with its heading', async ({ page }) => {
  const response = await page.goto('/posts/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Notícies');
});

test('a news card shows the month, the title and the summary of its post', async ({ page }) => {
  await page.goto('/posts/');

  const card = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'No som RES! — la refundació', exact: true }) });

  await expect(card.getByRole('heading', { level: 2 })).toHaveText('No som RES! — la refundació');
  await expect(card).toContainText('Juliol 2026');
  await expect(card).toContainText("Anunciem una refundació del grup, amb canvi d'integrants, d'identitat i... d'estil?");
});

test('a news card opens its post', async ({ page }) => {
  await page.goto('/posts/');
  const card = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'No som RES! — la refundació', exact: true }) });

  await card.getByRole('link', { name: 'Llegir la història' }).click();

  await expect(page).toHaveURL('/posts/refundacio/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('No som RES! — la refundació');
});

test('a news card about an album links to Spotify in a new tab', async ({ page }) => {
  await page.goto('/posts/');
  const card = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Segon àlbum disponible', exact: true }) });

  const link = card.getByRole('link', { name: "Escolta'l a Spotify" });

  await expect(link).toHaveAttribute('href', 'https://open.spotify.com/album/6fEkUKfEgqIdEo3IIYck5m?si=VXLT6ZdrS2KbJeuONtNF0g');
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', 'noopener');
});

test('a post opens with its title, its date and its text', async ({ page }) => {
  const response = await page.goto('/posts/refundacio/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('No som RES! — la refundació');
  await expect(page).toHaveTitle('No som RES! — la refundació');
  await expect(page.getByRole('time')).toHaveText('23 de juliol del 2026');
  await expect(page.getByRole('time')).toHaveAttribute('datetime', '2026-07-23');
  await expect(page.getByRole('heading', { level: 2, name: 'Una nova etapa' })).toBeVisible();
  await expect(page.getByText('RES! ha mort! Llarga vida a RES!')).toBeVisible();
});

test('the breadcrumb of a post goes back to the news', async ({ page }) => {
  await page.goto('/posts/refundacio/');
  const breadcrumb = page.getByRole('navigation', { name: "Fil d'Ariadna" });

  await breadcrumb.getByRole('link', { name: 'Notícies' }).click();

  await expect(page).toHaveURL('/posts/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Notícies');
});
