import { test } from "@playwright/test";

/**
 * Visual regression baseline for the current (pre-redesign) state.
 *
 * Captures one full-page screenshot per combination of:
 *   routes (5) × viewports (4) × themes (2) = 40 screenshots
 *
 * Screenshots are written to tests/e2e/screenshots/baseline/<route>/<width>w-<theme>.png
 * and committed as the baseline to compare against after the design system is applied.
 */

type Theme = "light" | "dark";

type Route = {
  /** File-system friendly name used for the screenshot directory. */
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

function screenshotPath(route: Route, size: ViewportSize, theme: Theme): string {
  return `tests/e2e/screenshots/baseline/${route.name}/${size.widthPx}w-${theme}.png`;
}

test.describe("visual regression baseline", () => {
  for (const route of ROUTES) {
    test.describe(route.name, () => {
      for (const size of VIEWPORTS) {
        test.describe(`${size.widthPx}w`, () => {
          for (const theme of THEMES) {
            test.describe(theme, () => {
              test.use({
                viewport: { width: size.widthPx, height: size.heightPx },
                colorScheme: theme,
              });

              test(`captures baseline screenshot ${route.name} @ ${size.widthPx}w ${theme}`, async ({ page }) => {
                await page.goto(route.path, { waitUntil: "networkidle" });
                await page.screenshot({
                  fullPage: true,
                  path: screenshotPath(route, size, theme),
                });
              });
            });
          }
        });
      }
    });
  }
});
