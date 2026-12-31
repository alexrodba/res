import { expect, test } from './fixtures';

type StructuredData = {
  '@context': string;
  '@graph': unknown[];
};

const pages = [
  { name: 'home page', path: '/' },
  { name: 'news page', path: '/posts/' },
  { name: 'post', path: '/posts/refundacio/' },
  { name: 'concerts page', path: '/concerts/' },
  { name: 'music page', path: '/music/' },
  { name: 'lyrics page', path: '/lyrics/' },
  { name: 'song page', path: '/lyrics/perboc/' },
  { name: 'press page', path: '/premsa/' },
  { name: 'about page', path: '/about/' },
];

for (const { name, path } of pages) {
  test(`the ${name} is in Catalan`, async ({ page }) => {
    await page.goto(path);

    const html = page.locator('html');

    await expect(html).toHaveAttribute('lang', 'ca');
  });

  test(`the ${name} has exactly one main heading`, async ({ page }) => {
    await page.goto(path);

    const mainHeadings = page.getByRole('heading', { level: 1 });

    await expect(mainHeadings).toHaveCount(1);
  });

  test(`the ${name} names its address on the live site as canonical`, async ({ page }) => {
    await page.goto(path);

    const canonical = page.locator('link[rel="canonical"]');

    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute('href', `https://www.nosomres.cat${path}`);
  });

  test(`the ${name} has exactly one block of structured data, with a graph`, async ({ page }) => {
    await page.goto(path);

    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();

    expect(blocks).toHaveLength(1);
    const data = JSON.parse(blocks[0]) as StructuredData;
    expect(data['@context']).toBe('https://schema.org');
    expect(data['@graph'].length).toBeGreaterThanOrEqual(3);
  });
}

test('every page has its own title and description', async ({ page }) => {
  const titles: string[] = [];
  const descriptions: string[] = [];

  for (const { path } of pages) {
    await page.goto(path);
    titles.push(await page.title());
    descriptions.push(await page.locator('meta[name="description"]').getAttribute('content') ?? '');
  }

  expect(new Set(titles).size).toBe(9);
  expect(new Set(descriptions).size).toBe(9);
  expect(descriptions).not.toContain('');
});
