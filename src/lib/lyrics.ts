import type { CollectionEntry } from 'astro:content';

export type Lyric = CollectionEntry<'lyrics'>;

const normalize = (title: string) => title.trim().toLowerCase();

/**
 * Finds a song's lyrics by title. Ignores case so a setlist typed as
 * "Polla Vella" still finds the song; covers match nothing.
 */
export function findLyric(lyrics: Lyric[], title: string): Lyric | undefined {
  return lyrics.find((lyric) => normalize(lyric.data.title) === normalize(title));
}
