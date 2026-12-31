import { describe, expect, it } from 'vitest';
import { breadcrumbNode, pageGraph, peopleNodes, webPageId, type SchemaNode } from '../../src/lib/structured-data';

type Graph = {
  '@context': string;
  '@graph': SchemaNode[];
};

const songPage = {
  url: 'https://www.nosomres.cat/lyrics/perboc/',
  title: 'Perboc — No som RES!',
  description: 'Lletra de «Perboc» de No som RES!',
};

describe('peopleNodes', () => {
  it('gives one person per name of a Catalan list', () => {
    const people = peopleNodes('Enric, Aimar i Àlex');

    expect(people).toEqual([
      { '@type': 'Person', name: 'Enric' },
      { '@type': 'Person', name: 'Aimar' },
      { '@type': 'Person', name: 'Àlex' },
    ]);
  });

  it('gives one person for a single name', () => {
    const people = peopleNodes('Àlex Martínez');

    expect(people).toEqual([{ '@type': 'Person', name: 'Àlex Martínez' }]);
  });

  it('keeps a name that contains the letter i whole', () => {
    const people = peopleNodes('Aimar i Maria');

    expect(people).toEqual([
      { '@type': 'Person', name: 'Aimar' },
      { '@type': 'Person', name: 'Maria' },
    ]);
  });

  it('gives nobody for an empty credit', () => {
    const people = peopleNodes('');

    expect(people).toEqual([]);
  });
});

describe('breadcrumbNode', () => {
  it('numbers the steps from 1 and links all but the last', () => {
    const steps = [
      { name: 'Inici', path: '/' },
      { name: 'Lletres', path: '/lyrics' },
      { name: 'Perboc' },
    ];

    const breadcrumb = breadcrumbNode(steps);

    expect(breadcrumb).toEqual({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inici', item: 'https://www.nosomres.cat/' },
        { '@type': 'ListItem', position: 2, name: 'Lletres', item: 'https://www.nosomres.cat/lyrics/' },
        { '@type': 'ListItem', position: 3, name: 'Perboc' },
      ],
    });
  });
});

describe('webPageId', () => {
  it('adds the page fragment to the address', () => {
    const id = webPageId('https://www.nosomres.cat/music/');

    expect(id).toBe('https://www.nosomres.cat/music/#webpage');
  });
});

describe('pageGraph', () => {
  it('returns valid JSON with a schema.org graph', () => {
    const json = pageGraph(songPage, []);

    const graph = JSON.parse(json) as Graph;
    expect(graph['@context']).toBe('https://schema.org');
    expect(graph['@graph']).toHaveLength(3);
  });

  it('has one website, one band and one page', () => {
    const json = pageGraph(songPage, []);

    const graph = JSON.parse(json) as Graph;
    expect(graph['@graph'].map((node) => node['@type'])).toEqual(['WebSite', 'MusicGroup', 'WebPage']);
    expect(graph['@graph'].map((node) => node['@id'])).toEqual([
      'https://www.nosomres.cat/#website',
      'https://www.nosomres.cat/#band',
      'https://www.nosomres.cat/lyrics/perboc/#webpage',
    ]);
  });

  it('describes the page with the given address, title and description', () => {
    const json = pageGraph(songPage, []);

    const graph = JSON.parse(json) as Graph;
    expect(graph['@graph'][2]).toEqual({
      '@type': 'WebPage',
      '@id': 'https://www.nosomres.cat/lyrics/perboc/#webpage',
      url: 'https://www.nosomres.cat/lyrics/perboc/',
      name: 'Perboc — No som RES!',
      description: 'Lletra de «Perboc» de No som RES!',
      inLanguage: 'ca',
      isPartOf: { '@id': 'https://www.nosomres.cat/#website' },
      about: { '@id': 'https://www.nosomres.cat/#band' },
    });
  });

  it('adds the nodes of the page after the site-wide ones', () => {
    const song: SchemaNode = { '@type': 'MusicComposition', name: 'Perboc' };
    const breadcrumb: SchemaNode = { '@type': 'BreadcrumbList', itemListElement: [] };

    const json = pageGraph(songPage, [song, breadcrumb]);

    const graph = JSON.parse(json) as Graph;
    expect(graph['@graph'].map((node) => node['@type'])).toEqual([
      'WebSite',
      'MusicGroup',
      'WebPage',
      'MusicComposition',
      'BreadcrumbList',
    ]);
  });

  it("replaces the shared band with a node that has the band's @id", () => {
    const bandWithAlbums: SchemaNode = {
      '@type': 'MusicGroup',
      '@id': 'https://www.nosomres.cat/#band',
      name: 'No som RES!',
      album: [{ '@type': 'MusicAlbum', name: 'Les teves merdes' }],
    };

    const json = pageGraph(songPage, [bandWithAlbums]);

    const graph = JSON.parse(json) as Graph;
    const bands = graph['@graph'].filter((node) => node['@type'] === 'MusicGroup');
    expect(bands).toEqual([
      {
        '@type': 'MusicGroup',
        '@id': 'https://www.nosomres.cat/#band',
        name: 'No som RES!',
        album: [{ '@type': 'MusicAlbum', name: 'Les teves merdes' }],
      },
    ]);
    expect(graph['@graph']).toHaveLength(3);
  });

  it('escapes a "</script>" in a title so that it cannot close the tag', () => {
    const page = { ...songPage, title: 'Perboc</script><script>alert(1)</script>' };

    const json = pageGraph(page, []);

    const graph = JSON.parse(json) as Graph;
    expect(json).not.toContain('<');
    expect(json).toContain('Perboc\\u003c/script>');
    expect(graph['@graph'][2].name).toBe('Perboc</script><script>alert(1)</script>');
  });
});
