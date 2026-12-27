import { expect, test } from "@playwright/test";

test("the skip link is the first tab stop and moves focus to the main content", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard navigation is checked on desktop");
  await page.goto("/");

  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(page.locator("main#main-content")).toBeFocused();
});

test("FAQ answers expand and collapse", async ({ page }) => {
  await page.goto("/");
  const question = page.locator("#faq h3 button").first();
  const answer = page.locator(`#${await question.getAttribute("aria-controls")}`);

  await expect(question).toHaveAttribute("aria-expanded", "false");
  await expect(answer).toBeHidden();
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(answer).toBeVisible();
});

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "the menu button only exists on small screens");

  test("opens as a modal, traps focus and restores it on Escape", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open navigation menu" });
    const menu = page.getByRole("dialog", { name: "Site navigation" });

    await toggle.click();
    await expect(menu).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(await menu.evaluate((dialog) => dialog.matches(":modal"))).toBe(true);
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

    // Focus must stay inside the dialog however far the user tabs.
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      const inside = await menu.evaluate((dialog) => dialog.contains(document.activeElement) || document.activeElement === document.body);
      expect(inside, `focus escaped the menu after ${i + 1} tabs`).toBe(true);
    }

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  });

  test("closes on a backdrop click", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const menu = page.getByRole("dialog", { name: "Site navigation" });
    await expect(menu).toBeVisible();

    await page.mouse.click(10, 400);
    await expect(menu).toBeHidden();
  });

  test("a link closes the menu and lands the section below the sticky header", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "FAQs" }).click();

    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
    await expect(page).toHaveURL(/#faq$/);
    // Smooth scrolling takes a moment; wait for the section to settle just under the sticky header.
    const sectionTop = () => page.locator("#faq").evaluate((section) => Math.round(section.getBoundingClientRect().top));
    await expect.poll(async () => { const top = await sectionTop(); return top >= 70 && top <= 100; }).toBe(true);
  });
});
