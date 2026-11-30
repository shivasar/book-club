import { expect, test } from "@playwright/test";

test("the homepage labels sample content and navigates to the launch pages", async ({
  page,
}) => {
  const response = await page.goto("/");

  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Book Club");
  await expect(
    page.getByRole("heading", { level: 1, name: "Good books. Better together." }),
  ).toBeVisible();
  await expect(page.getByText("Books, posts, and events are fictional sample content.")).toBeVisible();

  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  for (const [label, path] of [
    ["Community", "/community"],
    ["Events", "/events"],
    ["Library", "/library"],
    ["About", "/about"],
  ]) {
    await navigation.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(navigation.getByRole("link", { name: label, exact: true })).toHaveAttribute(
      "aria-current",
      "page",
    );
  }
});

test("a missing page supports keyboard navigation back home", async ({ page }) => {
  const response = await page.goto("/a-page-that-does-not-exist");

  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Return to home" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/$/);
});

test("unknown sample detail pages return a real 404", async ({ page }) => {
  for (const path of [
    "/library/not-a-sample",
    "/community/not-a-sample",
    "/events/not-a-sample",
  ]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  }
});
