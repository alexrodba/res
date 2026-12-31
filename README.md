# No som RES!

The official website of **No som RES!**, a punk rock band from Barcelona that sings in Catalan: news, concerts, records, lyrics and press.

Live at [www.nosomres.cat](https://www.nosomres.cat).

A static site built with [Astro](https://astro.build/) and hand-written CSS. The lyrics and the news are Markdown files in `src/content/`; albums, concerts and press are lists in `src/data/`. Every push to `main` publishes it on GitHub Pages.

## Development

Install [mise](https://mise.jdx.dev/) and run these once per clone, except the last one:

```bash
mise trust      # allow this repository's mise.toml
mise install    # Node and lefthook, at the pinned versions
mise run setup  # dependencies, test browser, Git hooks
mise run dev    # local site on http://localhost:4321
```

Other tasks (`mise tasks` lists them all):

| Task | What it does |
|---|---|
| `mise run lint` | Checks the code. `lint:fix` also fixes it. |
| `mise run typecheck` | Checks the types. |
| `mise run test` | Runs the unit tests. |
| `mise run e2e` | Builds the site and tests it in a browser. |
| `mise run build` | Builds the site into `dist/`. |
| `mise run preview` | Serves the built site. |
| `mise run ci` | Runs everything a pull request is checked against. |

Working with Claude Code also needs [jq](https://jqlang.org/), which a hook uses to keep it from reading credential files.

## Licence

[MIT](LICENSE) for the code. The fonts in `src/assets/fonts/` are under the SIL Open Font License, with their licences in `public/fonts/`.
