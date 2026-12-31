import { describe, expect, it } from 'vitest';
import { findLyric, type Lyric } from '../../src/lib/lyrics';

function song(id: string, title: string): Lyric {
  return {
    id,
    collection: 'lyrics',
    data: {
      title,
      date: new Date('2022-04-01'),
      album: 'Sou tots uns fills de puta',
      composer: 'Enric, Aimar i Àlex',
      mixer: 'Àlex Martínez',
    },
  };
}

describe('findLyric', () => {
  it('finds a song by its exact title', () => {
    const lyrics = [song('mor-ebri', 'Mor ebri'), song('polla-vella', 'Polla vella')];

    const lyric = findLyric(lyrics, 'Polla vella');

    expect(lyric?.id).toBe('polla-vella');
  });

  it('ignores upper and lower case', () => {
    const lyrics = [song('mor-ebri', 'Mor ebri'), song('polla-vella', 'Polla vella')];

    const lyric = findLyric(lyrics, 'POLLA Vella');

    expect(lyric?.id).toBe('polla-vella');
  });

  it('ignores spaces around the title', () => {
    const lyrics = [song('mor-ebri', 'Mor ebri'), song('polla-vella', 'Polla vella')];

    const lyric = findLyric(lyrics, '  Mor ebri ');

    expect(lyric?.id).toBe('mor-ebri');
  });

  it('returns undefined for a cover, which has no lyrics of the band', () => {
    const lyrics = [song('mor-ebri', 'Mor ebri'), song('polla-vella', 'Polla vella')];

    const lyric = findLyric(lyrics, 'R.A.M.O.N.E.S (Motörhead)');

    expect(lyric).toBeUndefined();
  });

  it('returns undefined when there are no lyrics', () => {
    const lyric = findLyric([], 'Mor ebri');

    expect(lyric).toBeUndefined();
  });
});
