import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { albums } from '../../src/data/albums';
import { press } from '../../src/data/press';

const lyricsFolder = fileURLToPath(new URL('../../src/content/lyrics/', import.meta.url));
const publicFolder = fileURLToPath(new URL('../../public', import.meta.url));

/** A value of the block between the '---' lines, written bare or in single or double quotes. */
function frontmatterValue(markdown: string, key: string): string | undefined {
  const frontmatter = /^---\n([\s\S]*?)\n---/.exec(markdown)?.[1] ?? '';
  const value = new RegExp(`^${key}:[ \\t]*(.*?)[ \\t]*$`, 'm').exec(frontmatter)?.[1];
  if (value?.startsWith('"')) return value.slice(1, -1).replace(/\\(.)/g, '$1');
  if (value?.startsWith("'")) return value.slice(1, -1).replace(/''/g, "'");
  return value;
}

/** 'Title, of album' for every Markdown file in the lyrics folder. */
function songsWithLyrics(): string[] {
  return readdirSync(lyricsFolder)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const markdown = readFileSync(`${lyricsFolder}${file}`, 'utf8');
      return `${frontmatterValue(markdown, 'title')}, of ${frontmatterValue(markdown, 'album')}`;
    });
}

describe('lyrics', () => {
  // The other way round is allowed: a song can be listed before its words are published.
  it('belong to a song that albums.ts lists, with that exact title and album', () => {
    const listedSongs = albums.flatMap((album) => album.songs.map((song) => `${song}, of ${album.name}`));

    const unlisted = songsWithLyrics().filter((song) => !listedSongs.includes(song));

    expect(songsWithLyrics()).toContain('Perboc, of Les teves merdes');
    expect(unlisted).toEqual([]);
  });
});

describe('albums', () => {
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
