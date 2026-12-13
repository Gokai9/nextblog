import { defineConfig, devices } from "@playwright/test";

/**
 * Visual regression verification for the (post-redesign) state of the site.
 *
 * Compares full-page screenshots of every route at 4 breakpoints × 2 themes
 * (light / dark via `prefers-color-scheme`) against the committed baseline in
 * tests/e2e/screenshots/baseline/<route>-<width>w-<theme>.png.
 *
 * Any unintended difference fails the run. To intentionally refresh the
 * baseline after a redesign, run with `UPDATE_SNAPSHOTS=1` (or
 * `npx playwright test --update-snapshots`) and commit the new snapshots.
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

  // Snapshots live alongside the committed baseline so verification compares
  // against (and --update-snapshot refreshes) the same files:
  // tests/e2e/screenshots/baseline/<route>-<width>w-<theme>.png
  snapshotPathTemplate: "{testDir}/screenshots/baseline/{arg}{ext}",

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
