import { test, expect } from "@playwright/test";
import { createTask } from "./scripts/create-task";

test.describe("Create Task", () => {
  test.beforeEach(async ({ page }) => {
    // Go to your app
    await page.goto("/");
  });

  test("should create a new task", async ({ page }) => {
    const title = await createTask(page);

    // Assert the task appears in the list
    await expect(
      page.getByRole("heading", { name: title }).first()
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
