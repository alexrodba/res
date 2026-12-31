import { getCollection } from 'astro:content';
import { albums } from '../data/albums';
import { pages } from '../data/pages';
import { findLyric } from '../lib/lyrics';
import { absoluteUrl } from '../lib/urls';

// A map of the site for AI assistants (https://llmstxt.org). Built only from
// texts the site already publishes: nothing is written for this file alone.

const { home, ...sections } = pages;

const link = (title: string, path: string, note?: string) =>
  `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ''}`;

export async function GET(): Promise<Response> {
  const lyrics = await getCollection('lyrics');
  const posts = await getCollection('posts');
  posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const songLinks = albums.flatMap((album) =>
    album.songs.flatMap((song) => {
      const lyric = findLyric(lyrics, song);
      return lyric ? [link(lyric.data.title, `/lyrics/${lyric.id}`, `${album.name}, ${album.year}`)] : [];
    }));

  const lines = [
    `# ${home.title}`,
    '',
    `> ${home.description}`,
    '',
    '## Pàgines',
    '',
    ...Object.values(sections).map((page) => link(page.title, page.path, page.description)),
    '',
    `## ${pages.posts.title}`,
    '',
    ...posts.map((post) => link(post.data.title, `/posts/${post.id}`, post.data.excerpt)),
    '',
    `## ${pages.lyrics.title}`,
    '',
    ...songLinks,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
