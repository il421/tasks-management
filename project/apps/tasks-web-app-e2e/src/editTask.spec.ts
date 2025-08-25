import { test, expect } from "@playwright/test";
import { createTask } from "./scripts/create-task";

test.describe("Edit Task", () => {
  test.beforeEach(async ({ page }) => {
    // Go to your app
    await page.goto("/");
  });

  test("should edit a task", async ({ page }) => {
    const title = await createTask(page);

    // Assert the task appears in the list
    await expect(
      page.getByRole("heading", { name: title }).first()
    ).toBeVisible();

    // Select container with specific task title text
    await page
      .locator(`article:has-text("${title}")`)
      // Find the button that has a span with "Edit" inside
      .locator('button:has(span:has-text("Edit"))')
      .first()
      // Click the Edit button
      .click();

    // Update title
    await page.getByRole("textbox", { name: /title/i }).fill(`${title}-edit`);

    // Submit
    await page.getByRole("button", { name: /submit/i }).click();
    // Assert the task appears in the list
    await expect(
      page.getByRole("heading", { name: `${title}-edit` }).first()
    ).toBeVisible();
  });
});
