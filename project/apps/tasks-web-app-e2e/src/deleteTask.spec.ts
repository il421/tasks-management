import { test, expect } from "@playwright/test";
import { createTask } from "./scripts/create-task";

test.describe("Delete Task", () => {
  test.beforeEach(async ({ page }) => {
    // Go to your app
    await page.goto("/");
  });

  test("should delete a task", async ({ page }) => {
    const title = await createTask(page);

    // Assert the task appears in the list
    await expect(
      page.getByRole("heading", { name: title }).first()
    ).toBeVisible();

    // Select container with specific task title text
    await page
      .locator(`article:has-text("${title}")`)
      // Find the button that has a span with "Edit" inside
      .locator('[data-testid="delete-task-button"]')
      .first()
      // Click the delete button
      .click();

    // Assert the task appears in the list
    await expect(
      page.getByRole("heading", { name: `${title}-edit` }).first()
    ).not.toBeVisible();
  });
});
