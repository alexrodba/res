import { band } from '../data/band';
import { pages } from '../data/pages';
import { absoluteUrl } from './urls';

export type SchemaNode = Record<string, unknown> & { '@type': string; '@id'?: string };

export type Breadcrumb = {
  name: string;
  /** Left out on the last step, which is the page itself. */
  path?: string;
};

export type WebPageInfo = {
  url: string;
  title: string;
  description: string;
};

const BAND_ID = `${absoluteUrl()}#band`;
const WEBSITE_ID = `${absoluteUrl()}#website`;

/** Points at the band, which every page's graph describes once. */
export const bandReference = { '@id': BAND_ID };

export const bandNode: SchemaNode = {
  '@type': 'MusicGroup',
  '@id': BAND_ID,
  name: band.name,
  alternateName: 'RES!',
  url: absoluteUrl(),
  description: pages.home.description,
  genre: ['Punk rock', 'Punk'],
  foundingDate: '2021',
  foundingLocation: { '@type': 'Place', name: 'Barcelona, Catalunya' },
  inLanguage: 'ca',
  email: band.email,
  sameAs: [band.instagram, band.spotify, band.bandcamp],
};

const websiteNode: SchemaNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: absoluteUrl(),
  name: band.name,
  inLanguage: 'ca',
  publisher: bandReference,
};

export function webPageId(url: string): string {
  return `${url}#webpage`;
}

export function breadcrumbNode(steps: Breadcrumb[]): SchemaNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: steps.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      ...(path ? { item: absoluteUrl(path) } : {}),
    })),
  };
}

/**
 * One Person per name in a credit written as a Catalan list
 * ("Enric, Aimar i Àlex"), instead of one mangled name.
 */
export function peopleNodes(names: string): SchemaNode[] {
  return names
    .split(/,\s*|\s+i\s+/)
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => ({ '@type': 'Person', name }));
}

/**
 * The page's whole JSON-LD block: site, band and page, plus the nodes that only
 * this page has. A node with the band's '@id' replaces the shared one.
 */
export function pageGraph(page: WebPageInfo, nodes: SchemaNode[]): string {
  const webPageNode: SchemaNode = {
    '@type': 'WebPage',
    '@id': webPageId(page.url),
    url: page.url,
    name: page.title,
    description: page.description,
    inLanguage: 'ca',
    isPartOf: { '@id': WEBSITE_ID },
    about: bandReference,
  };
  const pageBand = nodes.find((node) => node['@id'] === BAND_ID) ?? bandNode;
  const pageNodes = nodes.filter((node) => node !== pageBand);
  const graph = { '@context': 'https://schema.org', '@graph': [websiteNode, pageBand, webPageNode, ...pageNodes] };

  // A "</script>" inside a title would otherwise close the tag.
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
