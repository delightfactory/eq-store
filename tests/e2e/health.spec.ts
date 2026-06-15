import { test, expect } from "@playwright/test";

test.describe("Health Check Route", () => {
  test("should load and display correct SSR HTML structure in Arabic/RTL", async ({ page }) => {
    // Navigate to the health check page
    await page.goto("/health");

    // 1. Verify HTML lang and dir attributes (as required by execution notes and E2E)
    const htmlElement = page.locator("html");
    await expect(htmlElement).toHaveAttribute("lang", "ar");
    await expect(htmlElement).toHaveAttribute("dir", "rtl");

    // 2. Verify health page status text
    const heading = page.locator("h1");
    await expect(heading).toContainText("النظام نشط");
  });
});
