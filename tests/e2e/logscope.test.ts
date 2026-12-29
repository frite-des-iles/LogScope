import { test, expect, chromium } from "@playwright/test";

test.describe("LogScope Web E2E", () => {
  test("page loads successfully", async ({ page }) => {
    await page.goto("http://localhost:4173");

    // Vérifier que le titre contient LogScope
    await expect(page).toHaveTitle(/LogScope/);

    // Le body doit contenir du contenu
    await expect(page.locator("body")).toBeVisible();

    // Vérifier qu'on voit le h1
    await expect(page.locator("h1")).toBeVisible();
  });
});
