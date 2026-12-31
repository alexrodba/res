---
paths:
  - "tests/**"
  - "vitest.config.ts"
  - "playwright.config.ts"
---

# Test rules

Tests are documentation. Prefer readable over clever.

- `tests/unit/` runs on Vitest, with no build and no browser. `tests/e2e/` runs on Playwright and visits the built site in `dist/`, on a desktop and a mobile screen.
- `mise run e2e` builds the site first. `PREVIEW_PORT` changes the port, for two checkouts tested at the same time. Stop `mise run preview` first: Astro allows one preview server per checkout.
- Import `test` and `expect` from `tests/e2e/fixtures.ts` in browser tests. A test that asks for anything outside the local server fails.
- Write each test as three blocks separated by a blank line: Arrange, Act, Assert.
- Describe the behaviour in the present tense. Never start a description with "should".
- Compare against hardcoded expected values. No random values.
- Never depend on today's date. Fix the clock, so that tests do not start failing as time passes.
- No shared state: each test passes alone and in any order.
- Repetition is allowed. Extract a helper only when it clearly improves readability.
- Fix a flaky test at once or delete it. Never skip or retry it.
- New behaviour comes with a test, and a bug fix comes with a test that fails without the fix.
