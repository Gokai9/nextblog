import { defineConfig, devices } from "@playwright/test";

/**
 * Visual regression baseline for the current (pre-redesign) state of the site.
 *
 * Captures full-page screenshots of every route at 4 breakpoints × 2 themes
 * (light / dark via `prefers-color-scheme`). The screenshots are committed as
 * the baseline and compared against after the design system is applied.
 *
 * Run with: `pnpm test:visual` (runs `pnpm build` + `pnpm start` via webServer)
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",

  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  // Serve the production build so screenshots match the deployed state.
  // Reuses an already-running server on port 3000 when not in CI (e.g. `pnpm dev`).
  webServer: {
    command: "pnpm build && pnpm start",
    port: 3000,
    timeout: 180 * 1000,
    reuseExistingServer: !process.env.CI,
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
