import { test as base } from '@playwright/test';

export { expect } from '@playwright/test';

export const test = base.extend({
  // Tests never reach the internet: only the local preview server answers.
  context: async ({ context, baseURL }, use) => {
    await context.route((url) => url.origin !== baseURL, (route) => route.abort());
    await use(context);
  },
});
