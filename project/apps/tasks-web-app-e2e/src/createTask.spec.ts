import { test, expect } from "@playwright/test";

test.describe("Create Task", () => {
  test.beforeEach(async ({ page }) => {
    // Go to your app
    await page.goto("/");
  });

  test("should create a new task", async ({ page }) => {
    // Navigate to New Task page
    await page.getByText("NEW TASK").click();

    // Fill in the form
    await page
      .getByRole("textbox", { name: /title/i })
      .fill("Finish E2E tests");
    await page.getByLabel(/due date/i).fill("2025-08-30");
    await page.getByLabel(/medium/i).check();
    await page
      .getByRole("textbox", { name: /description/i })
      .fill("Write Playwright E2E test for new task form");

    // Submit
    await page.getByRole("button", { name: /submit/i }).click();

    // Assert the task appears in the list
    await expect(
      page.getByRole("heading", { name: "Finish E2E tests" }).first()
    ).toBeVisible();
  });

  test("should show validation errors when required fields are missing", async ({
    page,
  }) => {
    await page.getByText("NEW TASK").click();
    await page.getByLabel(/due date/i).fill("2025-08-30");

    await page.getByRole("button", { name: /submit/i }).click();

    await expect(page.getByText(/Required/i)).toBeVisible();
  });
});
