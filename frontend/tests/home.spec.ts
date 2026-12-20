
import { test, expect } from "@playwright/test";

test("InsightAI dashboard loads successfully", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await expect(page.locator("body")).toBeVisible();
 await expect(page.locator("body")).toContainText("InsightAI");
});

test("Login page loads successfully", async ({ page }) => {
  await page.goto("http://localhost:3000/login");

  await expect(page.locator("body")).toBeVisible();
  await expect(page.getByRole("heading")).toBeVisible();
});
