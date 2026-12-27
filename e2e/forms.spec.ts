import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({
    "x-forwarded-for": `e2e-${Date.now()}-${Math.random()}`,
  });
});

test("subscription preferences are visible and unconfigured delivery is observable", async ({
  page,
}) => {
  await page.goto("/subscribe");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Subscribe");
  await page.getByLabel("Email address").fill("reader@example.com");
  await page.getByRole("radio", { name: /^Everything/ }).check();
  await page
    .locator('input[name="startedAt"]')
    .evaluate((input: HTMLInputElement) => {
      input.value = "0";
    });
  await page.getByRole("button", { name: "Request subscription" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Email subscriptions are not configured",
  );
});

test("participation validates on the server and preserves the selected category", async ({
  page,
}) => {
  await page.goto("/participate?type=challenge&article=the-mandate");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Contribute to the work",
  );
  await expect(page.getByLabel("Contribution type")).toHaveValue("challenge");
  await page.waitForLoadState("networkidle");
  await page.locator("form").evaluate((form: HTMLFormElement) => {
    form.noValidate = true;
  });
  await page.getByLabel("Name").fill("Reader");
  await page.getByLabel("Email address").fill("reader@example.com");
  await page.getByLabel("Message").fill("Short");
  await page
    .locator('input[name="startedAt"]')
    .evaluate((input: HTMLInputElement) => {
      input.value = "0";
    });
  await page.getByRole("button", { name: "Send contribution" }).click();
  await expect(page.getByRole("alert")).toContainText("enough detail");
  await expect(page.getByLabel("Contribution type")).toHaveValue("challenge");
});

test("an invalid confirmation link has a useful state", async ({ page }) => {
  await page.goto("/subscribe/confirm?token=invalid");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Confirm your subscription",
  );
  await expect(
    page.getByRole("button", { name: "Confirm subscription" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Confirm subscription" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Invalid or expired link",
  );
});
