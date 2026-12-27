import { expect, test } from "@playwright/test";

test("Studio reports missing configuration without crashing", async ({
  page,
}) => {
  await page.goto("/studio");
  await expect(
    page.getByRole("heading", { name: "Editorial office not configured" }),
  ).toBeVisible();
  await expect(
    page.getByText("SANITY_PROJECT_ID", { exact: true }),
  ).toBeVisible();
});
