import { expect, test as base } from '@playwright/test';

export { expect };

export const test = base.extend({
  // The site depends on nothing but itself. A request to any other server is
  // stopped before it leaves the machine, and fails the test that caused it.
  context: async ({ context, baseURL }, use) => {
    const requestsOutsideTheSite: string[] = [];
    await context.route(
      (url) => url.origin !== baseURL,
      async (route) => {
        requestsOutsideTheSite.push(route.request().url());
        await route.abort();
      },
    );

    await use(context);

    expect(requestsOutsideTheSite).toEqual([]);
  },
});
