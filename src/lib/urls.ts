import { withBase } from './base';

/** Full address of a page or file on the live site, for crawlers and share cards. */
export function absoluteUrl(path = '/'): string {
  return new URL(withBase(path), import.meta.env.SITE).href;
}
