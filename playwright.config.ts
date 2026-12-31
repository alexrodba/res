import { defineConfig, devices } from '@playwright/test';

// PREVIEW_PORT keeps two checkouts on one machine from testing each other's build.
const port = process.env.PREVIEW_PORT ?? '4323';
const origin = `http://127.0.0.1:${port}`;

// Runs against the built site in dist/, so what is tested is what gets published.
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: origin,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npx astro preview --port ${port} --host 127.0.0.1`,
    // Astro sends the preview server to the background when a coding agent runs it,
    // and Playwright then reports that it exited early. This keeps it in front.
    env: { ASTRO_PREVIEW_BACKGROUND: '1' },
    url: origin,
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
