import { defineConfig } from 'vitest/config';

// concerts.ts splits upcoming and past dates in the machine's time zone.
// CI runs in UTC, so the unit tests do too, wherever they run.
process.env.TZ = 'UTC';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    // Astro sets this from `site` in astro.config.mjs; Vitest does not read that file.
    env: { SITE: 'https://www.nosomres.cat' },
  },
});
