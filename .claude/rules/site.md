---
paths:
  - "src/pages/**"
  - "src/components/**"
  - "src/layouts/**"
  - "src/lib/**"
  - "src/styles/**"
  - "public/**"
  - "astro.config.mjs"
---

# Site rules

## Links

- Build every internal link and asset path with `withBase` from `src/lib/base.ts`. It adds the final slash that GitHub Pages expects; without it every click takes a redirect.
- A link that opens a new tab has `rel="noopener"`.

## HTML and accessibility

- Semantic elements, one `h1` per page, headings in order.
- Everything works with the keyboard and focus is always visible. Use `<button>` for actions, `<a>` for navigation and `<details>` for anything that folds.
- Decorative images have `alt=""`; images that carry meaning have a description in Catalan.
- Small text needs a contrast of 4.5:1. The comments next to the colours in `global.css` say which ones are safe for text. Do not make the wordmark in the menu narrower than 176px: its red only passes at large sizes.

## Search engines and assistants

- Every page has its own title and description, set through the props of `Layout.astro`. Those of the fixed pages live in `src/data/pages.ts`.
- Every page that search engines may index has one JSON-LD `@graph`, built in `src/lib/structured-data.ts`. Pass extra nodes to `Layout.astro` instead of adding a second script.
- `llms.txt` is built from the published texts. Never write claims by hand in it.
- `/404` is `noindex` and has no canonical link, because it is not served at its own address.
- Structured data only states what the site already publishes.

## Styles

- Plain CSS in `src/styles/global.css`. No framework. Colours come from the variables in `:root`.
- The two breakpoints are 900px and 600px. Do not add others.
- Fonts are self-hosted in `src/assets/fonts/`, with their licences in `public/fonts/`. Do not add any third-party script, font, embed or image host.
- New movement respects `prefers-reduced-motion`.
