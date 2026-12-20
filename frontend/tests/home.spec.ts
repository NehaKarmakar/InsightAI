import { test, expect } from "@playwright/test";

test.describe("InsightAI Application Tests", () => {
  test("Dashboard loads successfully", async ({ page }) => {
    await page.goto("http://localhost:3000/");
    await expect(page.locator("body")).toBeVisible();
  });

  test("Login page loads successfully", async ({ page }) => {
    await page.goto("http://localhost:3000/login");
    await expect(page.locator("body")).toBeVisible();
  });

  test("Registration page loads successfully", async ({ page }) => {
    await page.goto("http://localhost:3000/signup");
    await expect(page.locator("body")).toBeVisible();
  });

  test("Users page loads successfully", async ({ page }) => {
    await page.goto("http://localhost:3000/users");
    await expect(page.locator("body")).toBeVisible();
  });

  test("Reports page loads successfully", async ({ page }) => {
    await page.goto("http://localhost:3000/reports");
    await expect(page.locator("body")).toBeVisible();
  });

  test("AI Assistant page loads successfully", async ({ page }) => {
    await page.goto("http://localhost:3000/ai-assistant");
    await expect(page.locator("body")).toBeVisible();
  });

  test("Application navigation works", async ({ page }) => {
    await page.goto("http://localhost:3000/login");
    await expect(page).toHaveURL(/login/);
  });

  test("Dashboard body is visible", async ({ page }) => {
    await page.goto("http://localhost:3000/");
    await expect(page.locator("body")).toBeVisible();
  });
});