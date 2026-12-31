import { expect, test } from './fixtures';

const songPaths = [
  '/lyrics/absurda-generacio/',
  '/lyrics/adolf-hipster/',
  '/lyrics/el-que-tu-vulguis/',
  '/lyrics/els-nois-del-forat-negre/',
  '/lyrics/horitzo/',
  '/lyrics/kebab-de-proximitat/',
  '/lyrics/les-teves-merdes/',
  '/lyrics/malmes/',
  '/lyrics/moderns-de-merda/',
  '/lyrics/mor-ebri/',
  '/lyrics/no-ens-cal-nom/',
  '/lyrics/no-puc-mes/',
  '/lyrics/onanisme/',
  '/lyrics/perboc/',
  '/lyrics/polla-vella/',
  '/lyrics/president/',
  '/lyrics/quan-fumavem-herba/',
  '/lyrics/violent-sharks/',
];

/** The addresses a sitemap lists, without the live site in front. */
function pathsIn(sitemap: string): string[] {
  return [...sitemap.matchAll(/<loc>https:\/\/www\.nosomres\.cat([^<]*)<\/loc>/g)].map((match) => match[1]);
}

test('robots.txt allows every page and points at the sitemap', async ({ request }) => {
  const response = await request.get('/robots.txt');

  const robots = await response.text();

  expect(response.status()).toBe(200);
  expect(robots).toContain('User-agent: *\nDisallow:\n');
  expect(robots).toContain('Sitemap: https://www.nosomres.cat/sitemap-index.xml');
});

test('the sitemap index points at the sitemap', async ({ request }) => {
  const response = await request.get('/sitemap-index.xml');

  const index = await response.text();

  expect(response.status()).toBe(200);
  expect(index).toContain('<loc>https://www.nosomres.cat/sitemap-0.xml</loc>');
});

test('the sitemap lists the fixed pages and the song pages', async ({ request }) => {
  const response = await request.get('/sitemap-0.xml');

  const paths = pathsIn(await response.text());

  expect(response.status()).toBe(200);
  expect(paths).toEqual(expect.arrayContaining(['/', '/posts/', '/concerts/', '/music/', '/lyrics/', '/premsa/', '/about/']));
  expect(paths).toEqual(expect.arrayContaining(songPaths));
});

test('the sitemap leaves out the not found page', async ({ request }) => {
  const response = await request.get('/sitemap-0.xml');

  const paths = pathsIn(await response.text());

  expect(paths).not.toEqual([]);
  expect(paths.filter((path) => path.includes('404'))).toEqual([]);
});

test('llms.txt opens with the name and the description of the band', async ({ request }) => {
  const response = await request.get('/llms.txt');

  const text = await response.text();

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('text/plain');
  expect(text.startsWith('# No som RES!\n\n> No som RES!, punk rock en català des de Barcelona.')).toBe(true);
});

test('llms.txt lists the pages', async ({ request }) => {
  const response = await request.get('/llms.txt');

  const text = await response.text();

  expect(text).toContain('- [Notícies](https://www.nosomres.cat/posts/): ');
  expect(text).toContain('- [Concerts](https://www.nosomres.cat/concerts/): ');
  expect(text).toContain('- [Música](https://www.nosomres.cat/music/): ');
  expect(text).toContain('- [Lletres](https://www.nosomres.cat/lyrics/): ');
  expect(text).toContain('- [Premsa](https://www.nosomres.cat/premsa/): ');
  expect(text).toContain('- [Qui som](https://www.nosomres.cat/about/): ');
});

test('llms.txt lists all 18 songs with their album and year', async ({ request }) => {
  const response = await request.get('/llms.txt');

  const text = await response.text();
  const songLinks = text.match(/https:\/\/www\.nosomres\.cat\/lyrics\/[a-z-]+\//g) ?? [];

  expect(songLinks.sort()).toEqual(songPaths.map((path) => `https://www.nosomres.cat${path}`));
  expect(text).toContain('- [Perboc](https://www.nosomres.cat/lyrics/perboc/): Les teves merdes, 2023');
  expect(text).toContain('- [Mor ebri](https://www.nosomres.cat/lyrics/mor-ebri/): Sou tots uns fills de puta, 2022');
});

test('every internal link and file of every page in the sitemap answers 200 without a redirect', async ({ request }) => {
  const sitemap = await request.get('/sitemap-0.xml');
  const pagePaths = pathsIn(await sitemap.text());
  const targets = new Set<string>();
  for (const pagePath of pagePaths) {
    const page = await request.get(pagePath);
    const html = await page.text();
    for (const [, target] of html.matchAll(/\s(?:href|src)="(\/[^"#]*)/g)) targets.add(target);
  }

  const failures: string[] = [];
  for (const target of targets) {
    const response = await request.get(target, { maxRedirects: 0 });
    if (response.status() !== 200) failures.push(`${target} answers ${response.status()}`);
  }

  expect(pagePaths).toContain('/lyrics/perboc/');
  expect(targets).toContain('/lyrics/perboc/');
  expect(targets).toContain('/img/covers/les-teves-merdes.jpg');
  expect(failures).toEqual([]);
});
