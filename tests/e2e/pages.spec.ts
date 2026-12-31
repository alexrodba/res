import { expect, test } from './fixtures';

const pages = [
  { path: '/', heading: 'No som RES!' },
  { path: '/posts/', heading: 'Notícies' },
  { path: '/concerts/', heading: 'Concerts' },
  { path: '/music/', heading: 'Música' },
  { path: '/lyrics/', heading: 'Lletres' },
  { path: '/premsa/', heading: 'Premsa' },
];

for (const { path, heading } of pages) {
  test(`${path} opens with its heading`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(heading);
  });
}
