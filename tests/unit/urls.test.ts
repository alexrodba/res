import { describe, expect, it } from 'vitest';
import { absoluteUrl } from '../../src/lib/urls';

describe('absoluteUrl', () => {
  it('returns the home page of the live site when no path is given', () => {
    const url = absoluteUrl();

    expect(url).toBe('https://www.nosomres.cat/');
  });

  it('ends a page address with a slash', () => {
    const url = absoluteUrl('/lyrics/perboc');

    expect(url).toBe('https://www.nosomres.cat/lyrics/perboc/');
  });

  it('leaves a file address without a trailing slash', () => {
    const url = absoluteUrl('/og/default.jpg');

    expect(url).toBe('https://www.nosomres.cat/og/default.jpg');
  });
});
