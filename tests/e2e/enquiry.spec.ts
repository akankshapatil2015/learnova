import { expect, test } from "@playwright/test";

// The e2e server runs without a database or email (see playwright.config.ts),
// so a valid enquiry is accepted and only logged.

test.describe("with JavaScript", () => {
  test("validates on the client, then submits through the Server Action", async ({ page }) => {
    let actionPosts = 0;
    page.on("request", (request) => {
      if (request.method() === "POST" && request.headers()["next-action"]) actionPosts++;
    });
    await page.goto("/#contact");
    const name = page.getByLabel(/Full name/);
    const email = page.getByLabel(/Work email/);
    const company = page.getByLabel(/Company/);
    const submit = page.getByRole("button", { name: "Enquire Now" });

    // An empty submit is stopped in the browser.
    await submit.click();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveAccessibleDescription("Please enter your full name.");
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(company).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel(/Training needs/)).not.toHaveAttribute("aria-invalid", "true");
    await expect(name).toBeFocused();
    expect(actionPosts).toBe(0);

    // Errors clear as each field is fixed.
    await name.fill("Asha Rao");
    await expect(name).not.toHaveAttribute("aria-invalid", "true");
    await email.fill("asha@");
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await email.fill("asha@acme.example");
    await company.fill("Acme");
    await expect(page.locator("[aria-invalid=true]")).toHaveCount(0);

    await submit.click();
    await expect(page.getByRole("status")).toHaveText(/^Thanks!/);
    expect(actionPosts).toBe(1);
    await expect(name).toHaveValue("");
  });

  test("keeps the honeypot away from people and quietly drops bots", async ({ page }) => {
    await page.goto("/#contact");
    const honeypot = page.locator('input[name="website"]');

    await expect(honeypot).toHaveAttribute("tabindex", "-1");
    expect(await honeypot.evaluate((input) => !!input.closest("[aria-hidden=true]"))).toBe(true);
    expect(await honeypot.evaluate((input) => input.getBoundingClientRect().right < 0)).toBe(true);

    // A bot fills every field, including the hidden one, and sees the normal answer.
    await page.getByLabel(/Full name/).fill("Spam Bot");
    await page.getByLabel(/Work email/).fill("bot@spam.example");
    await page.getByLabel(/Company/).fill("SpamCo");
    await honeypot.evaluate((input: HTMLInputElement) => (input.value = "https://spam.example"));
    await page.getByRole("button", { name: "Enquire Now" }).click();
    await expect(page.getByRole("status")).toHaveText(/^Thanks!/);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the server validates, keeps the user's input and accepts a corrected enquiry", async ({ page }) => {
    await page.goto("/");
    const name = page.getByLabel(/Full name/);
    const email = page.getByLabel(/Work email/);
    const company = page.getByLabel(/Company/);
    const message = page.getByLabel(/Training needs/);

    await name.fill("J");
    await email.fill("  Not-An-Email ");
    await company.fill("Acme");
    await message.fill("Leadership programme for 40 managers");
    // Enter submits a plain HTML form; the sticky header can cover the button on small screens.
    await company.press("Enter");

    await expect(page.getByRole("status")).toHaveText("Please correct the highlighted fields.");
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveAccessibleDescription("Please enter your full name.");
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(company).not.toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveValue("J");
    await expect(message).toHaveValue("Leadership programme for 40 managers");

    await name.fill("Jane Doe");
    await email.fill("  Jane@Acme.example ");
    await company.press("Enter");
    await expect(page.getByRole("status")).toHaveText(/^Thanks!/);
  });
});
