import { test, expect } from "@playwright/test";

/**
 * Visual regression verification.
 *
 * Compares one full-page screenshot per combination of:
 *   routes (5) × viewports (4) × themes (2) = 40 screenshots
 *
 * Each screenshot is compared against the committed baseline at
 * tests/e2e/screenshots/baseline/<route>-<width>w-<theme>.png. Any
 * unintended difference fails the run.
 *
 * Themes are applied via `prefers-color-scheme` (light / dark).
 */

type Theme = "light" | "dark";

type Route = {
  /** File-system friendly name used for the baseline directory. */
  readonly name: string;
  readonly path: string;
};

type ViewportSize = {
  readonly name: string;
  /** Width in CSS pixels. */
  readonly widthPx: number;
  /** Height in CSS pixels. */
  readonly heightPx: number;
};

const ROUTES: Route[] = [
  { name: "home", path: "/" },
  { name: "about", path: "/about" },
  { name: "blog", path: "/blog" },
  { name: "blog-post", path: "/blog/apa-itu-oop" },
  { name: "projects", path: "/projects" },
];

const VIEWPORTS: ViewportSize[] = [
  { name: "mobile", widthPx: 375, heightPx: 812 },
  { name: "tablet", widthPx: 768, heightPx: 1024 },
  { name: "desktop", widthPx: 1024, heightPx: 768 },
  { name: "wide", widthPx: 1440, heightPx: 900 },
];

const THEMES: Theme[] = ["light", "dark"];

/**
 * Waits until the page layout height stops changing, so screenshots are
 * deterministic. This catches late layout shifts (web-font swap after
 * `document.fonts.ready`, lazy images, hydration-driven reflow) that
 * `networkidle` does not flush.
 */
async function waitForStableHeight(page: import("@playwright/test").Page): Promise<void> {
  let previous = -1;
  let stableReadings = 0;
  while (stableReadings < 2) {
    const current = await page.evaluate(() => document.documentElement.scrollHeight);
    stableReadings = current === previous ? stableReadings + 1 : 0;
    previous = current;
    await page.waitForTimeout(100);
  }
}

function snapshotName(route: Route, size: ViewportSize, theme: Theme): string {
  // Playwright requires screenshot names to carry a `.png`/`.webp` extension.
  // Slashes are sanitised to dashes, so keep the name flat and unambiguous:
  // <route>-<width>w-<theme>.png
  return `${route.name}-${size.widthPx}w-${theme}.png`;
}

test.describe("visual regression", () => {
  for (const route of ROUTES) {
    test.describe(route.name, () => {
      for (const size of VIEWPORTS) {
        test.describe(`${size.widthPx}w`, () => {
          for (const theme of THEMES) {
            test.use({
              viewport: { width: size.widthPx, height: size.heightPx },
            });

            test(`matches baseline ${route.name} @ ${size.widthPx}w ${theme}`, async ({ page }) => {
              // Explicitly set colorScheme per-test; test.use() in a loop does not
              // reliably reset it between iterations, which made light and dark
              // produce identical screenshots (dark theme was vacuous).
              await page.emulateMedia({ colorScheme: theme });
              await page.goto(route.path, { waitUntil: "networkidle" });
              // Wait for web fonts (next/font Inter) to finish loading, then for
              // the resulting layout reflow to settle, so text line-wrapping is
              // stable across runs. Without this, font-swap (FOUT) changes
              // paragraph wrapping non-deterministically; only long pages such as
              // the blog post are sensitive enough to flip a wrap boundary.
              await page.evaluate(async () => {
                await document.fonts.ready;
              });
              await waitForStableHeight(page);
              await expect(page).toHaveScreenshot(snapshotName(route, size, theme), {
                fullPage: true,
                // Allow a small diff ratio so minor cross-environment font
                // rendering differences (local vs CI/Vercel) don't fail the run,
                // while still catching real layout or color regressions.
                maxDiffPixelRatio: 0.03,
              });
            });
          }
        });
      }
    });
  }
});
