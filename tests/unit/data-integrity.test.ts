import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { albums } from '../../src/data/albums';
import { press } from '../../src/data/press';

const lyricsFolder = fileURLToPath(new URL('../../src/content/lyrics/', import.meta.url));
const publicFolder = fileURLToPath(new URL('../../public', import.meta.url));

/** 'Title, of album' for every Markdown file in the lyrics folder. */
function songsWithLyrics(): string[] {
  return readdirSync(lyricsFolder)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const markdown = readFileSync(`${lyricsFolder}${file}`, 'utf8');
      const title = /^title: "(.*)"$/m.exec(markdown)?.[1];
      const album = /^album: "(.*)"$/m.exec(markdown)?.[1];
      return `${title}, of ${album}`;
    });
}

describe('albums', () => {
  it('have a lyrics file for every song, with that exact title and album', () => {
    const lyrics = songsWithLyrics();

    const songs = albums.flatMap((album) => album.songs.map((song) => `${song}, of ${album.name}`));

    expect(songs).not.toEqual([]);
    expect(lyrics.sort()).toEqual(songs.sort());
  });

  it('have their cover in the public folder', () => {
    const covers = albums.map((album) => album.cover);

    const missing = covers.filter((cover) => !existsSync(`${publicFolder}${cover}`));

    expect(covers).not.toEqual([]);
    expect(missing).toEqual([]);
  });

  it('have their share image in the public folder', () => {
    const shareImages = albums.map((album) => album.ogImage);

    const missing = shareImages.filter((image) => !existsSync(`${publicFolder}${image}`));

    expect(shareImages).not.toEqual([]);
    expect(missing).toEqual([]);
  });
});

describe('press', () => {
  it('has every image, scan and logo in the public folder', () => {
    const files = press
      .flatMap((feature) => [feature.image, feature.scan, feature.logo])
      .filter((file) => file !== undefined);

    const missing = files.filter((file) => !existsSync(`${publicFolder}${file}`));

    expect(files).not.toEqual([]);
    expect(missing).toEqual([]);
  });
});
