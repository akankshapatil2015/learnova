import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

async function expectNoViolations(page: Page, include?: string) {
  let builder = new AxeBuilder({ page }).withTags(WCAG_TAGS);
  if (include) builder = builder.include(include);
  const { violations } = await builder.analyze();
  // Listing ids and selectors makes a failure readable straight from the CI log.
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
}

test("home page has no WCAG 2.2 AA violations", async ({ page }) => {
  await page.goto("/");
  await expectNoViolations(page);
});

test("an open FAQ answer has no violations", async ({ page }) => {
  await page.goto("/");
  await page.locator("#faq h3 button").first().click();
  await expectNoViolations(page, "#faq");
});

test("the enquiry form's error state has no violations", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Enquire Now" }).click();
  await expect(page.getByLabel(/Full name/)).toHaveAttribute("aria-invalid", "true");
  await expectNoViolations(page, "#contact");
});

test("the open mobile menu has no violations", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the menu button only exists on small screens");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
  await expectNoViolations(page);
});

test("the admin sign-in page has no violations", async ({ page }) => {
  await page.goto("/admin/login");
  await expectNoViolations(page);
});
