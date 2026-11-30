import { expect, test } from "@playwright/test";

test("theme preferences apply on load and persist after toggling", async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem("theme-test-seeded")) {
      localStorage.setItem("theme", "dark");
      sessionStorage.setItem("theme-test-seeded", "yes");
    }
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/dark/);

  const toggle = page.getByRole("button", { name: "Switch to light mode" });
  await toggle.click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await expect(page.getByRole("button", { name: "Switch to dark mode" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await page.reload();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light");
});

test("mobile navigation traps focus, closes with Escape, and updates the active tab", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const menu = page.getByRole("dialog", { name: "Explore Book Club" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("button", { name: "Close menu" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  expect(
    await menu.evaluate((dialog) => dialog.contains(document.activeElement)),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  const quickNavigation = page.getByRole("navigation", { name: "Quick navigation" });
  await quickNavigation.getByRole("link", { name: "Events" }).click();
  await expect(page).toHaveURL(/\/events$/);
  await expect(quickNavigation.getByRole("link", { name: "Events" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("sample search is keyboard accessible and opens a matching preview", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Search sample content" });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog", { name: "Search the preview" });
  const search = dialog.getByRole("searchbox", { name: "Search sample content" });
  await expect(search).toBeFocused();
  await search.fill("quiet afternoon");
  await expect(dialog.getByRole("link", { name: /A slow Sunday kind of read/ })).toBeVisible();
  await search.fill("not a sample title");
  await expect(dialog.getByRole("status")).toHaveText("0 sample results");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await search.fill("Mira");
  await dialog.getByRole("link", { name: /The Garden Between Pages/ }).click();
  await expect(page).toHaveURL(/\/library\/the-garden-between-pages$/);
  await expect(page.getByRole("button", { name: "Add to my shelf" })).toBeDisabled();
});

test("library search and filters only filter the sample collection", async ({ page }) => {
  await page.goto("/library");
  const search = page.getByRole("searchbox", { name: "Search by title or author" });
  await search.fill("Mira");
  await expect(page.getByRole("status")).toHaveText("Showing 1 sample book");

  await page.getByLabel("Genre", { exact: true }).selectOption({ label: "Mystery" });
  await expect(page.getByText("No sample books found")).toBeVisible();

  await search.fill("");
  await expect(page.getByRole("status")).toHaveText("Showing 1 sample book");
  await page.getByLabel("Genre", { exact: true }).selectOption("");
  await page.getByLabel("Year", { exact: true }).selectOption("2024");
  await page.getByLabel("Minimum sample rating").selectOption("4.7");
  await expect(page.getByRole("status")).toHaveText("Showing 1 sample book");
  await expect(page.getByRole("heading", { name: "Under the Same Moon" })).toBeVisible();
});

test("community filters and sample post actions reflect preview-only behavior", async ({
  page,
}) => {
  await page.goto("/community");
  await page.getByRole("button", { name: "Discussion", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Showing 1 sample post");
  await page.getByLabel("Filter by sample book").selectOption("a-map-of-small-things");
  await expect(page.getByText("No sample posts match")).toBeVisible();
  await page.getByLabel("Filter by sample book").selectOption("");
  await page.getByRole("link", { name: "What makes a place feel like home?" }).click();

  await expect(page.getByRole("button", { name: "Like" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Post reply" })).toBeDisabled();
  await expect(page.getByText("Member actions are not connected in this preview.")).toBeVisible();
});

test("calendar navigation opens sample events without enabling real RSVPs", async ({ page }) => {
  await page.goto("/events");
  await page.getByRole("button", { name: "Calendar", exact: true }).click();
  await expect(page.getByRole("table", { name: "Sample event calendar for December 2026" })).toBeVisible();
  await page.getByRole("button", { name: "Previous month" }).click();
  await expect(page.getByRole("status")).toHaveText("No sample events this month.");
  await page.getByRole("button", { name: "Next month" }).click();
  await expect(page.getByRole("status")).toHaveText("3 sample events this month");
  await page.getByRole("table").getByRole("link", { name: "Pages & Chai: Book Discussion" }).click();
  await expect(page.getByRole("button", { name: "Going", exact: true })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Add to calendar" })).toBeDisabled();
});

test("account pages use real authentication", async ({ page }) => {
  await page.goto("/login");
  await expect(page).toHaveURL(/\/login$/);
  
  // Check that form fields exist and are enabled (not disabled preview)
  const emailInput = page.getByRole("textbox", { name: "Email", exact: true });
  const passwordInput = page.getByRole("textbox", { name: "Password" });
  const signInButton = page.getByRole("button", { name: "Sign In" });
  
  await expect(emailInput).toBeEnabled();
  await expect(passwordInput).toBeEnabled();
  await expect(signInButton).toBeEnabled();
  
  // Check signup link works
  await page.getByRole("link", { name: "Sign up" }).click();
  await expect(page).toHaveURL(/\/signup$/);
  
  // Check form fields on signup page exist and are enabled
  const displayNameInput = page.getByRole("textbox", { name: "Display Name" });
  const signUpEmailInput = page.getByRole("textbox", { name: "Email", exact: true });
  const signUpPasswordInput = page.getByRole("textbox", { name: "Password" });
  const createButton = page.getByRole("button", { name: /Sign Up/i });
  
  await expect(displayNameInput).toBeEnabled();
  await expect(signUpEmailInput).toBeEnabled();
  await expect(signUpPasswordInput).toBeEnabled();
  await expect(createButton).toBeEnabled();
});

test("book tilt is disabled when reduced motion is requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const cover = page.locator(".hero-feature__cover");
  const bounds = await cover.boundingBox();
  expect(bounds).not.toBeNull();
  if (!bounds) throw new Error("The featured cover is not visible.");

  await page.mouse.move(bounds.x + bounds.width * 0.3, bounds.y + bounds.height * 0.3);
  await expect.poll(() => cover.evaluate((element) => element.style.getPropertyValue("--tilt-y"))).not.toBe("");

  await page.emulateMedia({ reducedMotion: "reduce" });
  const before = await cover.evaluate((element) => getComputedStyle(element).transform);
  await page.mouse.move(bounds.x + bounds.width * 0.4, bounds.y + bounds.height * 0.3);
  const after = await cover.evaluate((element) => getComputedStyle(element).transform);
  expect(after).toBe(before);
  await expect(cover).toHaveCSS("transition-duration", "0s");
});

test("the featured cover responds to a horizontal touch gesture", async ({ browser, baseURL }) => {
  if (!baseURL) throw new Error("The browser test base URL is missing.");
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  });
  try {
    const page = await context.newPage();
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const cover = page.locator(".hero-feature__cover");
    await cover.scrollIntoViewIfNeeded();
    const bounds = await cover.boundingBox();
    if (!bounds) throw new Error("The featured cover is not visible.");

    const session = await context.newCDPSession(page);
    const x = bounds.x + bounds.width * 0.25;
    const y = bounds.y + bounds.height * 0.3;
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y }],
    });
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: x + 35, y }],
    });
    await expect.poll(() => cover.evaluate((element) => element.style.getPropertyValue("--tilt-y"))).not.toBe("");
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await expect.poll(() => cover.evaluate((element) => element.style.getPropertyValue("--tilt-y"))).toBe("0deg");
  } finally {
    await context.close();
  }
});
