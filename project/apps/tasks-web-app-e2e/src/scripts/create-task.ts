import type { Page } from "playwright-core";

export const createTask = async (page: Page) => {
  const increment = Math.floor(Math.random() * 1000) + 1;
  const title = `Finish E2E tests-${increment}`;
  // Navigate to New Task page
  await page.getByText("NEW TASK").click();

  // Fill in the form
  await page.getByRole("textbox", { name: /title/i }).fill(title);
  await page.getByLabel(/due date/i).fill("2025-08-30");
  await page.getByLabel(/medium/i).check();
  await page
    .getByRole("textbox", { name: /description/i })
    .fill("Write Playwright E2E test for new task form");

  // Submit
  await page.getByRole("button", { name: /submit/i }).click();
  return Promise.resolve(title);
};
