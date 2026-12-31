# No som RES!

The live site https://www.nosomres.cat: the official website of No som RES!, a punk rock band from Barcelona that sings in Catalan. A static Astro 7 site with hand-written CSS, TypeScript data files and Markdown content. No backend. GitHub Pages serves the build.

## What must never break

- **Merging publishes.** Every push to `main` builds the site and puts it live at once. Work on a branch and open a pull request. Only the owner merges.
- **The band's words are the band's.** Lyrics, posts, concerts, albums, press, contact details and credits change only when the owner asks. If something looks wrong, report it with a suggestion. Full rules: `.claude/rules/content.md`.
- **The design is settled.** No visible change unless the owner asked for it. Explain any difference on screen in the pull request.
- **Everything is in Catalan.** Page texts, labels, alt texts and descriptions. Code, comments, commits and documentation are in English.
- **This repository is public.** No personal details about the band members beyond what the site already publishes, and no internal notes, links or paths.

## Layout

- `src/content/lyrics/` and `src/content/posts/`: one Markdown file per song and per news item. `src/content.config.ts` is their schema.
- `src/data/`: albums, concerts and press as typed lists, the band's links, and the title and description of each page.
- `src/pages/`: the routes. `src/layouts/Layout.astro` is the shell of every page: metadata, share cards and structured data.
- `src/components/`: the blocks the pages share.
- `src/lib/`: helpers. `withBase` builds every internal link, `concerts.ts` splits upcoming and past dates, and `structured-data.ts` builds the JSON-LD.
- `src/styles/global.css`: all the styles.
- `public/`: files published exactly as they are.
- `tests/unit/` and `tests/e2e/`: tests of the source and of the built site.

Rules for the content, the site, the tests and the workflows live in `.claude/rules/` and load only for those paths.

## Entry points

- Install tools with `mise install`. Node is pinned in `.nvmrc` and lefthook in `mise.toml`; never install them another way.
- The hook in `.claude/hooks/` needs `jq` on the machine. Without it, reading files is blocked.
- A new clone or worktree needs `mise trust` once.
- First-time setup: `mise run setup`. Safe to rerun.
- Development site: `mise run dev`. Built site: `mise run build`, then `mise run preview`. Both on http://localhost:4321.
- Lint: `mise run lint`; with fixes: `mise run lint:fix`. ESLint also formats. There is no Prettier.
- Types: `mise run typecheck`.
- Unit tests: `mise run test`. Browser tests: `mise run e2e`, which builds the site first. Everything CI runs: `mise run ci`, before opening a pull request.
- In development, run things through `mise run <task>`, never `npm run` directly.
- Commits and pushes go through lefthook: pre-commit lints and fixes the staged code, pre-push runs the unit tests. Never pass `--no-verify`.
- lefthook does not install its hooks where Git's `core.hooksPath` is set, and `mise run setup` prints a warning. Never use its `--force` or `--reset-hooks-path`: they overwrite or disconnect personal hooks.

## Code conventions

- Keep code simple and small. No abstraction until the code needs it; no refactor without a concrete reason.
- Use descriptive names.
- TypeScript: `type`, not `interface`. No `any`. Name the types and export the ones other files can use. Give functions with a complex result an explicit return type.
- When a change makes code unused, remove that code in the same pull request. Report unrelated dead code instead of removing it.
- Comments explain why, never what. Keep the ones that record a decision, such as contrast limits. Delete code instead of commenting it out.
- No TODO comments. If something needs doing, it becomes an issue.
- Think before adding a dependency: it needs a clear reason, active maintenance, a small footprint and a compatible licence.

## Git

- Commit messages and pull request titles: `<type>: <subject>`, in English, 72 characters at most. `type` is one of `fix`, `feat`, `deploy`, `chore`, `docs`, `test`.
- Branch names: `<type>-short-description`.
- Never force-push a shared branch.
- No AI attribution: no co-author trailer, no "generated with" footer.
