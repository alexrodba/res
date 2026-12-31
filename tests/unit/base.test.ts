import { describe, expect, it } from 'vitest';
import { withBase } from '../../src/lib/base';

describe('withBase', () => {
  it('returns the site root when no path is given', () => {
    const href = withBase();

    expect(href).toBe('/');
  });

  it('ends page routes with a slash', () => {
    const href = withBase('/music');

    expect(href).toBe('/music/');
  });

  it('keeps the slash of a route that already ends with one', () => {
    const href = withBase('/lyrics/perboc/');

    expect(href).toBe('/lyrics/perboc/');
  });

  it('adds the leading slash when the path has none', () => {
    const href = withBase('concerts');

    expect(href).toBe('/concerts/');
  });

  it('leaves files without a trailing slash', () => {
    const href = withBase('/img/bg2.jpeg');

    expect(href).toBe('/img/bg2.jpeg');
  });
});
