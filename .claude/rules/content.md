---
paths:
  - "src/content/**"
  - "src/data/**"
---

# Content rules

Published words, dates, names, links and credits are facts about the band. Never correct, complete or rephrase them on your own: report what looks wrong and suggest the fix.

## Lyrics (`src/content/lyrics/*.md`)

- `album` must match the `name` of an album in `src/data/albums.ts` exactly, or the song disappears from the lyrics index.
- `title` must match the song's name in that album's `songs`, which gives the track order and links the record to the words.
- `composer` is a Catalan list ("Enric, Aimar i Àlex"). The structured data splits it at the commas and at the "i".
- Line breaks in the body are part of the lyrics.

## Posts (`src/content/posts/*.md`)

- `excerpt` is the text of the news card and the page's meta description.
- With `linkUrl`, the card opens that address instead of the post's own page.

## Dates

- Write dates as `YYYY-MM-DD`. They mean midnight UTC, so read and format them in UTC.

## Concerts (`src/data/concerts.ts`)

- Each build decides which concerts are upcoming and which are past. A past date stays under "Propers concerts" until the next deploy.
- `venue` and `city` are optional because the early gigs were recorded with only one of them. Never fill in the missing one by guessing.
- Setlists use the full song titles, not the band's short names, so that each song links to its lyrics. Covers carry the original band in parentheses and have no link.

## Press (`src/data/press.ts`)

- The order in the file is the order on the page. The home page shows the first three.
- An entry whose `url` is `#` has no link to the coverage: a compact row shows "Aviat" and the featured one "Enllaç aviat".
