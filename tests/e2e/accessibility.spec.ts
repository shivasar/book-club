import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = ["/", "/community", "/events", "/library", "/about", "/join", "/login"];

function contrastRatio(foreground: string, background: string) {
  function luminance(color: string) {
    const channels = color.match(/[\d.]+/g);
    if (!channels || channels.length < 3) throw new Error(`Unexpected color: ${color}`);
    const [red, green, blue] = channels.slice(0, 3).map((channel) => {
      const value = Number(channel) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  }

  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

test("key text meets 4.5:1 contrast in light and dark themes", async ({ page }) => {
  await page.goto("/");
  for (const theme of ["light", "dark"]) {
    await page.evaluate((value) => localStorage.setItem("theme", value), theme);
    await page.reload();
    await expect(page.locator("html")).toHaveClass(theme === "dark" ? /dark/ : /light/);

    const pairs = await page.evaluate(() => {
      const checks = [
        ["body text", "body", "body"],
        ["hero description", ".hero__description", "body"],
        ["hero label", ".hero-feature__label", ".hero-feature__arch"],
        ["primary button", ".hero__actions .button-primary", ".hero__actions .button-primary"],
        ["post text", ".post-card__body", ".post-card"],
        ["preview notice", ".preview-banner", ".preview-banner"],
      ];
      return checks.map(([name, textSelector, backgroundSelector]) => {
        const text = document.querySelector(textSelector);
        const background = document.querySelector(backgroundSelector);
        if (!text || !background) throw new Error(`Missing contrast target: ${name}`);
        return {
          name,
          foreground: getComputedStyle(text).color,
          background: getComputedStyle(background).backgroundColor,
        };
      });
    });
    for (const pair of pairs) {
      expect(
        contrastRatio(pair.foreground, pair.background),
        `${theme}: ${pair.name}`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  }
});

test("launch-page previews have no WCAG A/AA violations in either theme", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/");
  for (const theme of ["light", "dark"]) {
    await page.evaluate((value) => localStorage.setItem("theme", value), theme);
    for (const route of routes) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(results.violations, `${theme}: ${route}`).toEqual([]);
    }
  }
});

test("mobile navigation and search dialogs have no WCAG A/AA violations", async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  for (const buttonName of ["Open menu", "Search sample content"]) {
    await page.getByRole("button", { name: buttonName }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations, buttonName).toEqual([]);
    await page.keyboard.press("Escape");
  }
});

test("preview pages fit the required viewport widths without obscuring the footer", async ({
  page,
}) => {
  test.setTimeout(120_000);
  for (const width of [375, 640, 1024, 1280]) {
    await page.setViewportSize({ width, height: 812 });
    for (const route of routes) {
      await page.goto(route);
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      expect(dimensions.document, `${route} at ${width}px`).toBeLessThanOrEqual(dimensions.viewport + 1);
      expect(dimensions.body, `${route} at ${width}px`).toBeLessThanOrEqual(dimensions.viewport + 1);
    }
    if (width === 375) {
      const targets = await page.locator(".bottom-nav a, .header-actions .icon-button").evaluateAll(
        (elements) =>
          elements
            .map((element) => element.getBoundingClientRect())
            .filter((rect) => rect.width > 0 && rect.height > 0)
            .map((rect) => ({ width: rect.width, height: rect.height })),
      );
      expect(targets.length).toBeGreaterThan(0);
      for (const target of targets) {
        expect(target.width).toBeGreaterThanOrEqual(44);
        expect(target.height).toBeGreaterThanOrEqual(44);
      }
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      const footer = await page.locator(".footer-bottom").boundingBox();
      const bottomNav = await page.getByRole("navigation", { name: "Quick navigation" }).boundingBox();
      expect(footer).not.toBeNull();
      expect(bottomNav).not.toBeNull();
      if (!footer || !bottomNav) throw new Error("Footer or mobile navigation is missing.");
      expect(footer.y + footer.height).toBeLessThanOrEqual(bottomNav.y + 2);
    }
  }
});
